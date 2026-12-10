# Revisão de segurança — V2 2.16

## Estado e limites da revisão

Esta revisão cobre o backend Spring Boot, o frontend React, o frontend Angular
na branch `angular`, os testes, as configurações versionadas e os workflows
visíveis no repositório. É uma revisão de código e configuração, complementada
pelas suítes automatizadas disponíveis; não é uma certificação ASVS nem um teste
de intrusão.

Nenhum banco Oracle foi acessado ou alterado nesta etapa. Os privilégios da conta
Oracle, as regras de rede, os objetos concedidos e a existência de database links
não foram verificados. Por isso, a exposição de funções Oracle pelas consultas
dinâmicas permanece um risco potencial alto, não uma vulnerabilidade confirmada.
Até essa verificação, a etapa não deve ser considerada encerrada.

Referências utilizadas:

- [OWASP Top 10:2025](https://top10.owasp.org/2025/)
- [OWASP API Security Top 10:2023](https://owasp.org/API-Security/editions/2023/en/)
- [OWASP ASVS 5.0](https://asvs.owasp.org/)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [Spring Security — autorização de requisições HTTP](https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html)

## Controles e decisões

### Autenticação, JWT e autorização

- O login emite JWT assinado com HS256. A chave é decodificada de Base64,
  precisa ter pelo menos 256 bits e vem de `JWT_SECRET`; configuração ausente ou
  curta impede a inicialização.
- O token conserva o prazo configurado atualmente (60 minutos por padrão) e
  inclui `sub`, perfil, ambiente, `iat`, `exp` e versão de autorização.
- Em cada requisição autenticada, o backend valida a assinatura, o algoritmo, as
  claims, a existência do ambiente configurado e o estado atual da conta no
  datasource selecionado. Conta excluída/inativa, perfil alterado, versão de
  autorização divergente ou ambiente removido invalidam o token. Falha na
  consulta do estado atual falha fechada com `503`.
- A versão de autorização deriva de `DT_ATUALIZACAO`; alteração de perfil, senha,
  estado ou dados do usuário invalida tokens anteriores. A consulta adicional
  ao Oracle em cada requisição autenticada aumenta a dependência e a carga do
  banco; latência e capacidade ainda precisam ser medidas em ambiente de
  homologação.
- Tokens emitidos antes desta mudança, sem `authVersion`, passam a ser
  rejeitados. Após a publicação, usuários terão de entrar novamente uma vez;
  nenhuma senha ou API Key é alterada.
- O contexto de ambiente é validado antes do acesso ao banco e sempre limpo no
  `finally`. O `RoutingDataSource` não usa fallback leniente para conexões
  inexistentes.
- O login HTML e o HTTP Basic padrão do Spring Security estão desabilitados.
  A conta em memória gerada automaticamente pelo Spring Boot também foi
  removida; a autenticação administrativa usa o fluxo JWT da aplicação.
- Não há autorização baseada apenas na interface. As regras backend são:

| Rota / método | Acesso | Restrições |
| --- | --- | --- |
| `POST /api/auth/login` | Público | Credenciais e ambiente validados pelo backend |
| `GET /api/environments` | Público | Nomes de ambientes configurados; sem credenciais |
| `GET /api/setup/status` | Público | Retorna apenas disponibilidade do setup |
| `POST /api/setup/admin` | Público na camada HTTP | Só cria o primeiro administrador, exige token de setup e ambiente sem usuários |
| `GET /api/health` | Público | Resposta simples de saúde |
| `GET /v3/api-docs/**`, `/swagger-ui/**` | Público | Documentação da API fica visível |
| `GET /api/auth/me`, `PUT /api/auth/password` | Qualquer perfil autenticado | Durante troca obrigatória, somente essas rotas são liberadas |
| Demais `/api/setup/**` | Autenticado | Regras de setup do serviço |
| `/api/users/**`, `/api/admin/**` | `ADMIN` | Operações administrativas |
| `/api/integrations/*/credentials/**` | `ADMIN`, `CREATOR` | Consumidor não gerencia credenciais |
| `GET /api/integrations/**`, `GET /api/endpoints/**` | `ADMIN`, `CREATOR`, `CONSUMER` | Leitura |
| Escritas em `/api/integrations/**`, `/api/endpoints/**` | `ADMIN`, `CREATOR` | CRUD e publicação |
| `GET` dinâmico sob `/api/**` | Conforme integração | `NONE` permanece público; `API_KEY` exige `X-API-Key` validada no datasource do ambiente |
| Outras rotas | Autenticado | Negação padrão |

O matcher genérico de `GET /api/**` é necessário hoje para as rotas dinâmicas
configuradas no banco. Ele amplia o risco de uma futura rota GET ser liberada
antes de receber uma regra explícita. Revisar `SecurityConfig` sempre que uma
rota nova for adicionada; substituir o matcher exige uma autorização que consiga
distinguir os caminhos dinâmicos sem quebrar o contrato atual.

### Senhas e credenciais

- Novas senhas exigem pelo menos 15 pontos de código Unicode, no máximo 128
  caracteres e no máximo 72 bytes UTF-8, limite efetivo de entrada do BCrypt.
  Espaços, Unicode e caracteres especiais são aceitos; não há regras artificiais
  de composição nem normalização/truncamento.
- A regra é centralizada no backend e aplicada a criação, setup, bootstrap,
  redefinição e troca. O React e o Angular apresentam validação equivalente.
  Login continua validando hashes existentes, sem redefinir senhas da V1.
- O armazenamento permanece BCrypt com fator padrão 10 do Spring Security. Não
  houve troca de algoritmo nem migração destrutiva.
- Falhas de login usam mensagem e status indistinguíveis. Para usuário
  inexistente é executada uma comparação BCrypt fictícia; para conta inativa a
  senha também é comparada antes da rejeição.
- API Keys são geradas com `SecureRandom` e 32 bytes (256 bits). A chave legada
  única da integração é armazenada por hash BCrypt. As credenciais múltiplas da
  V2 permanecem criptografadas com AES-256-GCM porque a API atual permite
  consultá-las novamente a usuários autorizados. A comparação da credencial
  descriptografada usa `MessageDigest.isEqual`. Não há regeneração automática.
  O consumo recebe a chave somente no header `X-API-Key`; a aplicação não lê
  chave pela URL.
- As respostas de listagem não incluem API Key nem hash. A exibição de chaves
  recém-criadas/legadas segue o fluxo administrativo existente. A reversibilidade
  da API Key múltipla é risco residual se o banco e a chave mestra forem obtidos
  juntos; a chave AES deve ficar em secret manager separado do Oracle. Segredos
  de JWT, criptografia, setup e Oracle devem vir de configuração externa, nunca
  de variáveis compiladas no browser.
- Bootstrap fica desabilitado por padrão e exige senha configurada. O setup
  inicial exige token configurado e só funciona em ambiente sem usuários.

### SQL dinâmico e recursos

- Valores de parâmetros são enviados por `NamedParameterJdbcTemplate`, sem
  concatenação direta dos valores recebidos.
- A validação textual aceita apenas consultas começando por `SELECT` e bloqueia
  ponto e vírgula, comentários SQL e `FOR UPDATE`. CTEs e comandos de escrita
  permanecem fora do contrato.
- O resultado fica limitado a 1000 linhas por padrão, aplicado no SQL Oracle e
  no `JdbcTemplate`; o timeout padrão é 30 segundos e é configurável por
  `DYNAMIC_QUERY_TIMEOUT_SECONDS`.
- Esses controles reduzem abuso, mas não tornam todo `SELECT` inofensivo. Uma
  função, package ou database link acessível à conta Oracle pode produzir
  efeitos ou alcançar objetos fora da intenção da aplicação. O regex não é
  fronteira de segurança suficiente.
- Não foi alterado o schema nem criado script Oracle nesta etapa.

### HTTP, navegador, erros, logs e auditoria

- CORS é configurável por `integration-hub.cors.allowed-origins`, aceita apenas
  os métodos usados pela API e não habilita credenciais de browser. Produção
  deve listar origens exatas; não usar wildcard para origem privada.
- CSRF permanece desabilitado porque JWT administrativo e API Key são enviados
  em headers explícitos, sem cookies de autenticação. Se isso mudar para cookie,
  a análise de CSRF deve ser refeita.
- Spring Security aplica os headers padrão de proteção. CSP e Permissions
  Policy não estão definidos pela aplicação; configurar no proxy/web server do
  deploy. HSTS só protege tráfego HTTPS, que também deve ser obrigatório no
  proxy/ingress de produção.
- React e Angular usam `sessionStorage` para o JWT: a sessão termina ao fechar
  a aba/instância do navegador e logout/401 limpa o estado. Um XSS de mesma
  origem ainda poderia ler o token; não foi encontrada renderização explícita
  de HTML não confiável (`innerHTML`, `dangerouslySetInnerHTML` ou bypass de
  sanitização) na revisão estática.
- Erros de negócio não reconhecidos retornam mensagem genérica HTTP 500. Erros
  JDBC/Oracle não são devolvidos ao cliente. React e Angular distinguem código
  ausente de código inválido e não tratam código malformado como conflito legado.
- Logs de erro registram rota e classe da exceção, sem mensagem Oracle/JDBC ou
  stack trace nas respostas. Auditoria redige nomes de parâmetros sensíveis
  reconhecidos. Aplicações consumidoras ainda devem evitar enviar dados pessoais
  ou segredo como parâmetro de negócio se não precisarem que ele apareça no
  histórico.
- Actuator expõe apenas `health` e `info`; detalhes do health estão desligados.
  `GET /api/health` e OpenAPI permanecem públicos por compatibilidade operacional
  e de desenvolvimento; avalie restringir OpenAPI no proxy de produção.

### Dependências, segredos e CI

- O workflow versionado declara `permissions: contents: read`, não publica
  releases e não precisa de secrets de produção.
- Configurações versionadas usam variáveis de ambiente; `application-cloud-local.yml`
  e wallets locais não devem ser versionados. `VITE_*` e valores compilados do
  Angular são públicos e não podem conter segredos.
- `npm audit fix` sem `--force` atualizou apenas os lockfiles React e Angular;
  a auditoria completa reportou zero vulnerabilidades nas dependências de
  produção e desenvolvimento dos dois frontends.
- Gitleaks 8.30.1 encontrou sete correspondências `generic-api-key` no diff
  atual, todas em fixtures de testes de `AuthControllerTest` e
  `SecurityConfigTest`. São valores artificiais usados para testar autenticação;
  não houve correspondência em configuração ou código de produção. A busca no
  histórico também encontrou fixtures de teste antigos. Os resultados foram
  inspecionados sem exibir os valores.
- A análise de CVEs Maven não foi concluída: o plugin OWASP Dependency-Check
  não está no cache local e não há `NVD_API_KEY` disponível para obter a base
  atual de avisos. Nenhuma conclusão de ausência de CVEs Maven é feita.

## Riscos residuais

| Risco | Severidade / estado | Impacto | Mitigação existente | Próxima ação / etapa | Aprovação |
| --- | --- | --- | --- | --- | --- |
| Conta Oracle administrativa também executa SQL configurável; grants/funções não foram inspecionados | **Potencial alto; não confirmado** | Um `SELECT` pode invocar funções/packages ou alcançar objetos concedidos à conta | Bind parameters, política textual read-only, limite de linhas e timeout | DBA deve listar grants diretos/por roles, `EXECUTE`, database links e objetos acessíveis em homologação. Se necessário, propor conta/datasource exclusivo de leitura com allowlist de views e plano compatível V1/V2 | **Sim**, antes de separar datasources ou alterar grants |
| Ausência de rate limiting dentro da aplicação | Médio; confirmado | Tentativas automatizadas de login, validação de API Key ou setup podem consumir CPU/DB | BCrypt e mensagens de login uniformes; setup exige token | Configurar limites no proxy confiável para login/setup e chamadas dinâmicas. Se adotar limite na aplicação, definir limites, IP confiável, NAT e política de bloqueio sem lockout permanente | Sim para política que possa bloquear usuários legítimos |
| Matcher genérico `GET /api/**` necessário ao roteamento dinâmico | Médio; risco de regressão | Uma nova rota GET pode ficar pública por engano | Regras específicas vêm antes do matcher; controlador dinâmico verifica auth type | Revisar SecurityConfig e adicionar teste de autorização junto de cada rota nova; desenhar matcher route-aware antes de substituição | Não para revisão; sim se houver mudança de contrato |
| `sessionStorage` é acessível a JavaScript de mesma origem | Médio; residual de arquitetura | XSS pode exfiltrar JWT ainda válido | Expiração, revogação por versão, limpeza em logout/401, frameworks escapam texto padrão | Manter CSP no deploy e evitar scripts de terceiros; cookie HttpOnly exigiria projeto separado de CSRF/contrato | Sim para migração de transporte |
| As API Keys múltiplas da V2 são descriptografáveis pelo backend para permitir consulta administrativa | Médio; risco residual do contrato | Acesso simultâneo ao banco e à chave AES pode revelar chaves ativas | AES-256-GCM, chave fora do banco, autorização `ADMIN`/`CREATOR`, comparação em tempo constante, lista sem chave | Em futura evolução compatível, avaliar exibição única e armazenamento apenas de hash; preservar a API atual nesta etapa | Sim, porque altera schema e contrato |
| Limite e timeout não impedem todo consumo no banco nem controle de concorrência por cliente | Médio; residual | Consulta cara pode manter conexão ocupada por até 30s | Timeout, pool limitado por ambiente, máximo 1000 linhas | Medir em homologação e monitorar pool; limites por cliente/proxy e views autorizadas podem ser necessários | Não para observabilidade; sim para novos limites de produto |
| CSP/Permissions Policy não são emitidos pela aplicação | Baixo; deploy | Reduz defesa em profundidade contra scripts e recursos de terceiros | Headers padrão Spring Security e escaping dos frameworks | Configurar headers no proxy e validar no deploy HTTPS | Não |
| OpenAPI, nomes de ambientes e health simplificado estão acessíveis sem login | Baixo; intencional | Revela rotas e nomes de ambiente, sem credenciais ou detalhes do banco | Status do setup contém apenas disponibilidade; health sem detalhe; gestão segue autenticada | Restringir Swagger/OpenAPI no proxy de produção se a política exigir | Não |
| Varredura de CVEs indisponível quando os registries/advisory databases não respondem | Informativo; pendente | Dependências não podem ser declaradas livres de vulnerabilidade conhecida | Lockfiles Maven/npm e validações existentes | Reexecutar scanners com rede no CI ou estação autorizada e revisar aplicabilidade antes de atualizar | Não |

## Validação executada

- Backend, em `main`: `mvnw clean verify` — **525 testes aprovados**, build
  concluído. A verificação usa a mesma aplicação de teste e não conecta ao
  Oracle Cloud; nenhum script SQL foi executado.
- React, em `main`: **295 testes em 35 arquivos aprovados**; lint e build
  passaram. A suíte específica do normalizador de erros também passou com 27
  testes.
- Angular, em `angular`: **162 testes em 30 arquivos aprovados**; lint e build
  passaram. O build ainda avisa que Browserslist contém alvos antigos fora do
  suporte desta versão do Angular; o bundle foi gerado com sucesso.
- `npm audit` após atualizações compatíveis: zero vulnerabilidades nos dois
  frontends. O `package.json` não foi alterado.
- A validação Maven terminou em `BUILD SUCCESS`; a análise de CVEs Maven segue
  pendente pela indisponibilidade do plugin/base descrita acima.

## Validação operacional ainda necessária

1. Com um DBA e Oracle de homologação isolado, revisar grants diretos e por
   roles, privilégios `EXECUTE`, database links e objetos acessíveis pela conta
   que executa SQL dinâmico. Nenhuma consulta ou script foi executado neste
   banco nesta etapa.
2. Após publicar, confirmar que usuários autenticam novamente porque tokens
   anteriores não possuem `authVersion`; validar troca de senha/perfil e
   credenciais API Key existentes.
3. Confirmar HTTPS obrigatório, origens CORS exatas, CSP/Permissions Policy e
   limites de requisições no proxy/ingress.
4. Rotacionar credenciais que tenham sido compartilhadas fora do gerenciador
   de segredos, após avaliar dependências operacionais. A rotação não é
   automática.

## Conclusão

As correções de código da aplicação tratam os problemas confirmados descritos
acima e as suítes de código foram aprovadas. A revisão permanece **pendente para
conclusão formal** até a verificação dos privilégios Oracle e uma análise Maven
de dependências com a base atual. Nenhum banco Oracle foi acessado ou
modificado nesta etapa.

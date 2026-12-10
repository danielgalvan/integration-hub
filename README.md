# Integration Hub

O **Integration Hub** é uma plataforma para criar, gerenciar e
disponibilizar APIs de integração sobre bases Oracle sem a necessidade
de implementar um controller Java para cada consulta.

A **V1 está funcional e publicada**. A **V2 está em desenvolvimento**,
com foco em múltiplas credenciais por integração, rastreabilidade das
execuções e melhoria do bootstrap de novas instalações.

> **Ambiente online:** https://integrationhub.duckdns.org

------------------------------------------------------------------------

## Arquitetura

### Produção

``` text
Internet
   │
   │ HTTPS
   ▼
Nginx
   ├── /         → React
   └── /api/**   → Spring Boot :8081
                      │
                      │ JDBC / Wallet
                      ▼
              Oracle Autonomous Database
```

O ambiente publicado utiliza:

-   Oracle Cloud Infrastructure (OCI);
-   Oracle Linux 9;
-   Nginx como servidor web e reverse proxy;
-   Spring Boot executado como serviço `systemd`;
-   Oracle Autonomous Database;
-   DuckDNS para hostname;
-   Let's Encrypt + Certbot para HTTPS e renovação automática.

### Desenvolvimento local

``` text
React + Vite :5175 ──┐
                     ├── proxy /api ──► Spring Boot :8081 ──► Oracle
Angular :4200 ──────┘
```

Os dois frontends são independentes e podem rodar ao mesmo tempo. Ambos
usam o mesmo backend, a mesma API e o mesmo banco. O React permanece em
`frontend/`; a implementação Angular fica em `frontend-angular/`. Cada
servidor encaminha as URLs relativas (`/api/...`) para
`http://localhost:8081`. Em produção, o Nginx deve manter `/api/**`
encaminhado ao Spring Boot e usar fallback para `index.html` nos caminhos
sem arquivo físico do React (por exemplo, `/setup`), com `try_files $uri
$uri/ /index.html;`.
------------------------------------------------------------------------

## Stack

### Backend

-   Java 21
-   Spring Boot 4.0.7
-   Spring Web MVC
-   Spring Security
-   Spring JDBC
-   HikariCP
-   Oracle JDBC
-   Oracle Wallet / Autonomous Database
-   JJWT
-   BCrypt
-   AES-256-GCM para proteção reversível das credenciais de integração
    da V2
-   OpenAPI 3.1 / Swagger UI
-   Maven
-   JUnit / Mockito

### Frontend

-   React 19
-   Vite 8
-   JavaScript
-   Vitest
-   Testing Library
-   ESLint
-   npm

### Frontend Angular

O projeto também possui uma segunda interface administrativa independente em
`frontend-angular/`, construída com Angular 22, Angular Material 22,
TypeScript 6, componentes standalone, Signals e Reactive Forms. Ela mantém o
React intacto e pode rodar em paralelo com o mesmo backend.

O Angular usa navegação lateral responsiva, tema claro/escuro, rotas carregadas
sob demanda e componentes próprios para formulários, listagens e diálogos. O
tema usa tokens de cor Material 3. A implementação cobre autenticação, perfis
A/C/U, integrações, credenciais, endpoints, teste de chamadas, usuários e
histórico paginado de execuções.

Ao restaurar uma sessão salva, o Angular valida o token em `/api/auth/me`
antes de criar as páginas protegidas. Se o backend estiver temporariamente
indisponível, a sessão fica bloqueada na tela de validação e pode ser
revalidada sem perder o token.

Requer Node.js 22.22.3 ou superior na linha 22, ou 24.15.0 ou superior na
linha 24. Para iniciar:

```bash
cd frontend-angular
npm install
npm start
```

O endereço local é `http://localhost:4200`. O proxy em
`frontend-angular/proxy.conf.json` encaminha `/api` para o backend local.

------------------------------------------------------------------------

## Funcionalidades

### Integrações

Uma `Integration` agrupa endpoints sob um `basePath`.

``` text
Integration
    │
    │ 1:N
    ▼
Endpoint
```

Exemplo:

``` text
name:      Pedidos
basePath:  /api/pedidos
active:    S
authType:  API_KEY
```

Regras principais do `basePath`:

-   obrigatório;
-   deve iniciar com `/api/`;
-   não deve terminar com `/`;
-   não pode conter espaços;
-   a resolução considera o `basePath` ativo mais específico.

### Endpoints dinâmicos

Cada endpoint define:

``` text
integrationId
name
description
path
method
sqlText
parameters
active
```

Atualmente, somente `GET` é disponibilizado dinamicamente.

Exemplo:

``` text
basePath: /api/pedidos
path:     /listar
```

Resultado:

``` http
GET /api/pedidos/listar?status=ABERTO
```

O backend resolve a integração e o endpoint em tempo de execução e
executa o SQL configurado no Oracle.

------------------------------------------------------------------------

## SQL dinâmico e parâmetros

As consultas devem utilizar **bind parameters**:

``` sql
select id,
       numero,
       status,
       valor_total
from pedido
where status = :status
```

Tipos suportados:

  Tipo          Formato
  ------------- --------------
  `VARCHAR2`    texto
  `NUMBER`      número
  `DATE`        `yyyy-MM-dd`
  `TIMESTAMP`   data/hora

Exemplo:

``` json
{
  "name": "pedido_id",
  "type": "NUMBER",
  "required": true
}
```

Os parâmetros são identificados a partir das bind variables do SQL e
podem ser gerados automaticamente pelo frontend.

### Restrições de segurança do SQL

O Integration Hub:

-   aceita somente uma instrução iniciada por `SELECT`;
-   utiliza bind parameters;
-   rejeita ponto e vírgula;
-   rejeita comentários SQL;
-   rejeita `SELECT ... FOR UPDATE`;
-   valida e converte parâmetros antes da execução;
-   limita a quantidade máxima de resultados.

O limite padrão é:

``` text
integration-hub.dynamic.max-results = 1000
```

------------------------------------------------------------------------

## Autenticação e autorização administrativa

As APIs administrativas utilizam usuários persistidos em `IH_USERS`,
senhas BCrypt e JWT stateless.

``` http
POST /api/auth/login
```

Exemplo:

``` json
{
  "username": "admin",
  "password": "senha",
  "environment": "development"
}
```

Chamadas protegidas utilizam:

``` http
Authorization: Bearer <token>
```

`401 Unauthorized` representa ausência ou invalidez da autenticação.

`403 Forbidden` representa usuário autenticado sem permissão para a
operação.

### Contrato padronizado de erros — V2 2.14

As respostas de erro preservam os campos existentes `timestamp`, `status`,
`error`, `message` e `path`, e acrescentam `code`. `fieldErrors` é enviado
quando a falha contém erros de validação por campo; o campo fica omitido nos
demais casos.

``` json
{
  "timestamp": "2026-12-06T20:00:00",
  "status": 409,
  "error": "Conflict",
  "message": "Não é possível realizar esta operação. O ambiente deve possuir pelo menos um administrador ativo.",
  "path": "/api/users/1",
  "code": "LAST_ACTIVE_ADMIN"
}
```

Erros de validação têm uma mensagem geral e mensagens seguras por campo. O
backend não devolve os valores rejeitados:

``` json
{
  "timestamp": "2026-12-06T20:00:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Existem dados inválidos na requisição.",
  "path": "/api/setup/admin",
  "code": "VALIDATION_ERROR",
  "fieldErrors": [
    { "field": "username", "message": "Usuário é obrigatório" }
  ]
}
```

Os clientes devem usar `code` para decisões de negócio e `status` para a
classificação HTTP. Respostas legadas sem `code` continuam aceitas pelo
React e pelo Angular, que usam o status como fallback. Não use o texto de
`message` para decidir navegação ou estado da aplicação.

#### Códigos implementados

| HTTP | Códigos | Uso |
| --- | --- | --- |
| 400 | `VALIDATION_ERROR`, `INVALID_REQUEST`, `INVALID_JSON`, `INVALID_PARAMETER`, `MISSING_PARAMETER`, `INVALID_ENVIRONMENT`, `INVALID_PASSWORD` | DTOs, JSON, parâmetros, ambiente e regras de entrada inválidas |
| 401 | `AUTHENTICATION_REQUIRED`, `INVALID_CREDENTIALS`, `INVALID_TOKEN`, `TOKEN_EXPIRED`, `INVALID_API_KEY` | Login, JWT ou API Key ausente/inválido/expirado |
| 403 | `ACCESS_DENIED`, `SETUP_NOT_AUTHORIZED` | Usuário autenticado sem permissão ou setup não autorizado |
| 404 | `RESOURCE_NOT_FOUND` | Integração, endpoint, credencial, usuário ou execução inexistente |
| 405 | `METHOD_NOT_ALLOWED` | Método HTTP não suportado pela rota |
| 409 | `RESOURCE_CONFLICT`, `DUPLICATE_USERNAME`, `DUPLICATE_EMAIL`, `LAST_ACTIVE_ADMIN`, `SETUP_ALREADY_COMPLETED` | Conflitos de negócio, incluindo proteção do último administrador e setup concluído |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | Tipo de conteúdo não suportado |
| 429 | `TOO_MANY_REQUESTS` | Limite de requisições |
| 500 | `DATABASE_ERROR`, `ENDPOINT_EXECUTION_ERROR`, `INTERNAL_ERROR` | Falha de banco não classificada como indisponibilidade, execução dinâmica ou erro interno inesperado |
| 502 | `BAD_GATEWAY` | Falha ao comunicar com serviço dependente |
| 503 | `DATABASE_UNAVAILABLE`, `SERVICE_UNAVAILABLE` | `DATABASE_UNAVAILABLE` exige causa JDBC classificada; indisponibilidade genérica usa `SERVICE_UNAVAILABLE` |
| 504 | `GATEWAY_TIMEOUT` | Tempo limite ao aguardar serviço dependente |

O `GlobalExceptionHandler` trata as exceções de negócio tipadas
(`BusinessValidationException`, `BusinessAuthenticationException`,
`BusinessAuthorizationException`, `BusinessConflictException` e
`ResourceNotFoundException`) e centraliza sua classificação HTTP. Uma
`IllegalStateException`, `IllegalArgumentException` ou outra exceção não
classificada não vira automaticamente erro de cliente: falhas internas
recebem `500 INTERNAL_ERROR` e mensagem pública segura.

JSON malformado usa `INVALID_JSON`; incompatibilidade de tipo usa
`INVALID_REQUEST` e identifica o campo sem repetir o conteúdo enviado.
Validações de DTO podem retornar vários itens em `fieldErrors`. Os handlers
de autenticação e autorização do Spring Security também serializam o mesmo
formato e preservam os status e headers relevantes. A resposta de login
mantém o indicador de troca obrigatória de senha; respostas de sucesso não
foram alteradas.

Falhas de banco retornam mensagens próprias para a operação. `503` é usado
somente quando a indisponibilidade de conexão é identificada; os demais
erros de persistência/consulta retornam `500`. Mensagens e logs não expõem
SQL, parâmetros, mensagens Oracle/JDBC, credenciais, tokens ou stack traces.
Para endpoints dinâmicos, erros mantêm a resposta pública segura e o
registro de execução com status, duração e classificação, sem alterar o
formato de sucesso nem criar uma segunda auditoria.

### Ajustes complementares no tratamento de erros — V2 2.14.1

`ResponseStatusException` preserva seu status HTTP válido e produz um código
e uma mensagem pública compatíveis com esse status. Apenas os headers
`Allow`, `Retry-After`, `WWW-Authenticate` e `Accept` são propagados quando
presentes; o motivo original da exceção não é devolvido. Status genéricos
502, 503 e 504 usam `BAD_GATEWAY`, `SERVICE_UNAVAILABLE` e `GATEWAY_TIMEOUT`;
`DATABASE_UNAVAILABLE` continua reservado a falhas de conexão classificadas.

Validações de parâmetros de entrada retornam 400. Violações na validação do
valor de retorno de um método e violações sem evidência de origem em uma
entrada HTTP retornam 500 sem `fieldErrors`. `BusinessExceptionStatusResolver`
é compartilhado pelo handler e pelo registro do histórico de endpoints
dinâmicos, mantendo o status auditado igual ao status HTTP.

React e Angular interpretam os erros por um catálogo local que associa código
e status a mensagens públicas controladas. Códigos desconhecidos podem ser
preservados para identificação programática, mas não liberam a mensagem
recebida. Respostas legadas sem código preservam apenas mensagens conhecidas;
as demais usam fallback contextual em 4xx e mensagens genéricas em 5xx.
Erros por campo só são mantidos quando estrutura, nome e mensagem pertencem
à lista segura; valores rejeitados e propriedades extras são descartados.

### Perfis

  Recurso                                Administrador   Criador   Consumidor
  ------------------------------------- --------------- --------- ------------
  Consultar integrações/endpoints              ✓            ✓          ✓
  Criar/editar/excluir integrações             ✓            ✓         ---
  Criar/editar/excluir endpoints               ✓            ✓         ---
  Testar endpoints                             ✓            ✓          ✓
  Gerenciar usuários                           ✓           ---        ---
  Gerenciar credenciais de integração          ✓            ✓         ---

Perfis internos:

``` text
A = Administrador
C = Criador
U = Consumidor
```

O frontend aplica as permissões e mantém o Consumidor em modo somente
leitura.

### Senhas

O gerenciamento de usuários inclui:

-   criação de usuário;
-   senha temporária;
-   troca obrigatória de senha;
-   reset administrativo;
-   armazenamento somente do hash BCrypt.

Novas senhas devem ter pelo menos 15 pontos de código Unicode e no máximo 72
bytes em UTF-8, para impedir que BCrypt ignore silenciosamente o sufixo de uma
senha longa. A API também limita o campo a 128 caracteres. Essa regra vale para
criação, bootstrap, setup, redefinição e troca de senha; senhas existentes
continuam válidas e não são redefinidas pela atualização. Consulte
[Revisão de segurança — V2 2.16](docs/security-review-2.16.md) para os detalhes
e riscos residuais.

### Proteção do último administrador ativo — V2 2.12

Cada ambiente precisa manter pelo menos um usuário com status `A` (ativo) e
perfil `A` (administrador). A regra é aplicada no backend, na mesma conexão e
transação do ambiente escolhido pelo JWT:

- não permite excluir, inativar ou rebaixar o último administrador ativo;
- permite editar nome, usuário e e-mail, além de trocar ou redefinir a senha;
- permite remover ou rebaixar um administrador quando outro administrador
  ativo permanecer;
- não conta administradores inativos e permite promover ou ativar usuários para
  recuperar ambientes sem administrador ativo.

As rotas `PUT /api/users/{id}` e `DELETE /api/users/{id}` retornam `409 Conflict`
com uma mensagem de negócio quando a operação deixaria o ambiente sem
administrador ativo. React e Angular antecipam a restrição na tela de usuários,
mas a validação do backend é a proteção definitiva. A lista usada pelo React é
a resposta completa de `GET /api/users`, sem paginação local para essa regra.

Para evitar que duas requisições simultâneas removam os últimos administradores,
as operações de atualização e exclusão são transacionais e obtêm no Oracle um
bloqueio `SHARE ROW EXCLUSIVE` da tabela `IH_USERS` antes de consultar o usuário e
contar administradores ativos. O Oracle mantém esse bloqueio até commit ou
rollback; assim, outras instâncias que tentem alterar ou excluir usuários da
mesma tabela aguardam e validam a quantidade já atualizada. O bloqueio usa o
datasource selecionado pelo contexto do JWT, isolando ambientes. Não é necessária
migração ou alteração de schema.

Os testes automatizados verificam as regras de serviço, consulta parametrizada,
resposta HTTP de conflito e restrições dos dois frontends. A suíte não executa
testes concorrentes em Oracle real. Para comprovar a coordenação entre instâncias,
use um ambiente Oracle isolado com dois administradores ativos e envie, quase ao
mesmo tempo e por duas instâncias ou sessões, operações para excluir ou inativar
cada administrador. Uma operação deve concluir; a outra deve retornar `409`, e
deve restar exatamente um administrador ativo. Em seguida, confirme que editar
os demais dados do administrador restante funciona e que ativar/promover outro
usuário permite voltar a gerenciar os administradores normalmente.

------------------------------------------------------------------------

## Autenticação dos endpoints dinâmicos

A autenticação administrativa é independente da autenticação de consumo.

Cada integração define:

``` text
NONE
API_KEY
```

### `NONE`

O endpoint pode ser consumido sem API Key.

``` http
GET /api/pedidos/listar?status=ABERTO
```

### `API_KEY`

Todos os endpoints da integração exigem o header:

``` http
X-API-Key: ihub_xxxxxxxxxxxxxxxxx
```

### Credenciais de integração --- V2

A V2 introduz **múltiplas credenciais por integração**.

Uma credencial representa um consumidor externo da integração, por
exemplo:

``` text
Sistema Tasy
Sistema Financeiro
Cliente X
Teste Daniel
```

Cada credencial pertence a uma integração e possui:

``` text
id
integrationId
name
apiKey
active
lastUsedAt
createdBy
createdAt
updatedBy
updatedAt
```

As credenciais são independentes dos usuários administrativos do IHUB.

Uma integração pode possuir várias credenciais e cada credencial poderá
consumir todos os endpoints pertencentes àquela integração.

A API Key:

-   é gerada aleatoriamente com prefixo `ihub_`;
-   é protegida no Oracle com criptografia reversível AES-256-GCM;
-   pode ser consultada novamente por usuários autorizados;
-   pode ser regenerada;
-   pode ser ativada ou desativada;
-   nunca é retornada nas listagens de credenciais;
-   não deve ser enviada como parâmetro da URL;
-   deve ser enviada no header `X-API-Key`.

A chave mestra AES utilizada para proteger as credenciais fica fora do
banco e do repositório:

``` text
API_KEY_ENCRYPTION_KEY
```

A perda ou substituição dessa chave impede a descriptografia das API
Keys já armazenadas.

> **Status da V2:** o gerenciamento administrativo das múltiplas
> credenciais já está implementado. A autenticação dos endpoints
> dinâmicos ainda está sendo migrada do mecanismo legado de uma única
> API Key para as novas credenciais.

### APIs de credenciais

Somente `ADMIN` e `CREATOR` possuem acesso.

``` http
GET  /api/integrations/{integrationId}/credentials
GET  /api/integrations/{integrationId}/credentials/{credentialId}

POST /api/integrations/{integrationId}/credentials
PUT  /api/integrations/{integrationId}/credentials/{credentialId}
PUT  /api/integrations/{integrationId}/credentials/{credentialId}/active

GET  /api/integrations/{integrationId}/credentials/{credentialId}/api-key
POST /api/integrations/{integrationId}/credentials/{credentialId}/api-key
```

Exemplo de criação:

``` http
POST /api/integrations/1/credentials
Authorization: Bearer <token>
Content-Type: application/json
```

``` json
{
  "name": "Sistema Tasy"
}
```

A criação retorna a API Key gerada:

``` json
{
  "apiKey": "ihub_xxxxxxxxxxxxxxxxx"
}
```

A listagem retorna apenas os metadados da credencial, sem expor
`apiKeyEncrypted` ou a API Key.

### Mecanismo legado da V1

Durante a migração da V2, ainda existem em `IH_INTEGRATION`:

``` text
API_KEY_HASH
API_KEY_CREATED_AT
```

e a rota legada:

``` http
POST /api/integrations/{id}/api-key
```

A autenticação dos endpoints dinâmicos ainda utiliza esse mecanismo até
a conclusão da etapa de migração da V2.

------------------------------------------------------------------------

## Ambientes e DataSources

O backend suporta conexões Oracle configuradas em:

``` text
integration-hub.datasource.connections
```

A tela de login carrega os ambientes dinamicamente:

``` http
GET /api/environments
```

Exemplo:

``` json
[
  {
    "id": "development",
    "name": "Desenvolvimento Local"
  },
  {
    "id": "cloud",
    "name": "Oracle Cloud"
  }
]
```

Quando existe apenas uma conexão configurada, ela também é utilizada
como DataSource padrão para operações sem ambiente explícito, como
health check e bootstrap. Com múltiplas conexões, o ambiente selecionado
continua obrigatório.

### Configuração local

Configurações reais, credenciais, Wallets e segredos não devem ser
versionados.

Configurações sensíveis são fornecidas por arquivos locais ignorados
pelo Git ou variáveis de ambiente, incluindo:

``` text
JWT_SECRET
API_KEY_ENCRYPTION_KEY
```

O CORS é configurável por ambiente através de:

``` text
integration-hub.cors.allowed-origins
```

ou:

``` text
CORS_ALLOWED_ORIGINS
```

### Bootstrap do primeiro administrador

O bootstrap cria um usuário ADMIN ativo somente nos ambientes habilitados cuja
tabela `IH_USERS` está vazia. A senha usa a política comum: pelo menos 15
pontos de código Unicode, no máximo 128 caracteres e 72 bytes UTF-8. O valor
é codificado pelo `PasswordEncoder` existente e o primeiro acesso exige a troca
da senha. A senha é validada apenas quando a criação é necessária. Ambientes
com usuários existentes são ignorados sem alterar usuários, permissões ou
senhas.

O recurso fica desabilitado por padrão. As propriedades globais existentes
continuam compatíveis:

``` text
BOOTSTRAP_ADMIN_ENABLED=false
BOOTSTRAP_ADMIN_USERNAME=admin
BOOTSTRAP_ADMIN_NAME=Administrador
BOOTSTRAP_ADMIN_EMAIL=
BOOTSTRAP_ADMIN_PASSWORD=
```

Para uma instalação nova, forneça a senha fora dos arquivos versionados e
habilite o bootstrap apenas nos ambientes que devem receber o administrador.
Não há senha padrão. Username, nome e senha são validados quando um usuário
precisa ser criado; e-mail é opcional.

As configurações também podem ser definidas por ambiente em
`integration-hub.bootstrap.admin.environments.<id>`, usando o mesmo identificador
de `integration-hub.datasource.connections`. Exemplo com credenciais distintas
e fallback campo a campo:

``` yaml
integration-hub:
  bootstrap:
    admin:
      enabled: false
      username: ${BOOTSTRAP_ADMIN_USERNAME:admin}
      name: ${BOOTSTRAP_ADMIN_NAME:Administrador}
      email: ${BOOTSTRAP_ADMIN_EMAIL:}
      password: ${BOOTSTRAP_ADMIN_PASSWORD:}
      environments:
        development:
          enabled: true
          username: ${BOOTSTRAP_ADMIN_DEVELOPMENT_USERNAME:admin-development}
          password: ${BOOTSTRAP_ADMIN_DEVELOPMENT_PASSWORD:}
        cloud:
          enabled: ${BOOTSTRAP_ADMIN_CLOUD_ENABLED:false}
          username: ${BOOTSTRAP_ADMIN_CLOUD_USERNAME:admin-cloud}
          password: ${BOOTSTRAP_ADMIN_CLOUD_PASSWORD:}
```

Os identificadores `development` e `cloud` são exemplos; use as chaves de
conexão configuradas na aplicação. Propriedades específicas prevalecem sobre
as globais. Quando uma propriedade específica é omitida, o valor global é
usado. Um valor específico explicitamente vazio é mantido como vazio e não faz
fallback — em particular, uma senha vazia causa erro se a criação for
necessária. Uma habilitação específica `false` prevalece sobre a habilitação
global `true`, e `true` por ambiente pode habilitar o bootstrap mesmo que a
configuração global esteja desabilitada.

No exemplo, as variáveis `BOOTSTRAP_ADMIN_DEVELOPMENT_*` são usadas porque o
YAML as referencia explicitamente. Para outro ambiente, adicione a seção com a
chave correspondente e os placeholders desejados. As variáveis globais
`BOOTSTRAP_ADMIN_ENABLED`, `BOOTSTRAP_ADMIN_USERNAME`, `BOOTSTRAP_ADMIN_NAME`,
`BOOTSTRAP_ADMIN_EMAIL` e `BOOTSTRAP_ADMIN_PASSWORD` continuam suportadas.

Ambientes desabilitados não consultam o banco. Os habilitados são processados
independentemente pelo roteamento existente. Se uma conexão ou consulta falhar,
os ambientes restantes ainda são processados e, ao final, a inicialização da
aplicação falha. Logs e exceções incluem ambiente, etapa, categoria, tipos de
erro e, quando disponível, SQLState/código do fornecedor; mensagens e causas
brutas não são propagadas, para evitar exposição de credenciais, senhas, hashes
ou tokens.

Após inicializar cada ambiente necessário, defina o global como
`BOOTSTRAP_ADMIN_ENABLED=false`, remova os segredos de bootstrap e retire
eventuais overrides com `enabled: true`. O bootstrap não redefine senhas nem
recupera acesso em instalações existentes.

### Tela de setup da primeira instalação — V2 2.13

O setup pela interface é um fluxo separado do bootstrap automático. Ele fica
desabilitado por padrão e só pode criar o primeiro usuário quando a configuração
estiver explicitamente habilitada e um token forte estiver configurado. A tela
não substitui nem habilita o bootstrap.

Propriedades globais:

``` text
INITIAL_SETUP_ENABLED=false
INITIAL_SETUP_TOKEN=
```

Configure `INITIAL_SETUP_ENABLED=true` e forneça `INITIAL_SETUP_TOKEN` por
variável de ambiente ou gerenciador de segredos. Gere um valor aleatório com,
no mínimo, 32 caracteres; por exemplo, no PowerShell:

``` powershell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

O token não tem valor padrão, não deve ser versionado e não deve ser enviado em
URL. Tokens efetivos precisam ter entre 32 e 512 caracteres. Também é possível
configurar `enabled` e `token` por conexão em
`integration-hub.setup.environments.<id>`, usando a mesma chave definida em
`integration-hub.datasource.connections`. Campo omitido herda o global; token
explicitamente vazio não herda o token global. Uma ativação por ambiente pode
substituir `enabled: false` global, e `enabled: false` por ambiente desativa o
setup global naquele ambiente.

O frontend consulta `GET /api/setup/status?environment=<id>` ao selecionar um
ambiente. A resposta contém somente `available`; uma falha nessa consulta é
mostrada como erro de verificação e nunca como confirmação de banco vazio.
Quando disponível, a tela solicita nome de usuário, nome, e-mail opcional,
senha e token. O `POST /api/setup/admin` recebe esses campos e o identificador
do ambiente. O backend ignora permissões/status enviados pelo cliente e cria
sempre um administrador ativo. A senha é armazenada pelo `PasswordEncoder` e
não exige troca obrigatória no primeiro login. O fluxo não autentica o usuário
automaticamente; ao concluir, retorna ao login com o ambiente escolhido.

As telas React e Angular também pedem a confirmação da senha. Essa confirmação
é validada apenas no navegador e nunca é enviada à API. Os campos de senha têm
controles independentes para mostrar/ocultar o conteúdo; o token permanece
oculto e é validado na interface entre 32 e 512 caracteres, sem alteração do
valor informado. Se outra instância concluir o setup primeiro, o HTTP 409
limpa os campos sensíveis, retorna ao login com o ambiente selecionado e
consulta novamente a disponibilidade. O login e o setup usam títulos de página
dinâmicos, como `Login | Integration Hub` e
`Configuração inicial | Integration Hub`.

O backend valida novamente configuração, token, ambiente e estado do banco no
momento da criação. O token é comparado em tempo constante e não aparece em
URL, logs ou resposta. O método transacional bloqueia `IH_USERS`, conta os
registros depois do bloqueio e só então insere o administrador. O bootstrap
automático usa a mesma proteção transacional, impedindo que inicializações
concorrentes criem dois primeiros usuários no Oracle.

Depois de criar o administrador, defina `INITIAL_SETUP_ENABLED=false` e remova
ou invalide o token configurado. Em produção, use HTTPS e mantenha os segredos
em um gerenciador apropriado. Configure também limite de requisições no proxy
para `GET /api/setup/status` e `POST /api/setup/admin`; tokens incorretos são
rejeitados antes de acessar o banco. Se o bootstrap automático estiver
habilitado com credenciais válidas, ele pode criar o administrador no início
da aplicação antes que a tela seja usada. Um ambiente já inicializado responde
`available: false`; uma tentativa concorrente de criação recebe conflito
HTTP 409. Ambiente inválido retorna HTTP 400 e token ausente/incorreto ou
setup desabilitado retorna HTTP 403, sem expor o token nem a configuração
interna.

------------------------------------------------------------------------

## Persistência Oracle

As tabelas próprias da aplicação utilizam o prefixo `IH_`.

Principais tabelas atuais:

``` text
IH_INTEGRATION
IH_ENDPOINT
IH_USERS
IH_INTEGRATION_CREDENTIAL
IH_EXECUTION
```

### `IH_INTEGRATION_CREDENTIAL`

Estrutura utilizada pelas múltiplas credenciais da V2:

``` text
ID
INTEGRATION_ID
NAME
API_KEY_ENCRYPTED
ACTIVE
LAST_USED_AT
CREATED_BY
CREATED_AT
UPDATED_BY
UPDATED_AT
```

Existe uma restrição de unicidade para:

``` text
(INTEGRATION_ID, NAME)
```

Portanto, uma mesma integração não pode possuir duas credenciais com o
mesmo nome.

`IH_INTEGRATION` ainda mantém temporariamente os campos legados:

``` text
AUTH_TYPE
API_KEY_HASH
API_KEY_CREATED_AT
```

Os scripts de instalação ficam em:

``` text
backend/database/install/
```

Entre eles:

``` text
003_create_ih_integration_credential.sql
004_create_ih_execution.sql
```

As migrações para bancos já existentes ficam em `migration/`.

------------------------------------------------------------------------

### Retenção do histórico de execuções — V2 2.10

Para cada ambiente Oracle configurado, o backend remove automaticamente,
em lotes, execuções finalizadas cuja
`FINISHED_AT` seja anterior à data de corte. A rotina mantém registros em
andamento (`FINISHED_AT` nulo) e também mantém registros exatamente na data
de corte. Cada lote é executado em uma transação independente.

Valores padrão: retenção de 90 dias, lote de 1.000 registros e execução
diária às 03:00 no fuso horário do processo Java. A rotina vem habilitada;
use `EXECUTION_RETENTION_ENABLED=false` para desabilitá-la.

As propriedades podem ser configuradas no `application.yml`:

``` yaml
integration-hub:
  execution-retention:
    enabled: true
    retention-days: 90
    batch-size: 1000
    cron: "0 0 3 * * *"
```

Também podem ser configuradas pelas variáveis `EXECUTION_RETENTION_ENABLED`,
`EXECUTION_RETENTION_DAYS`, `EXECUTION_RETENTION_BATCH_SIZE` e
`EXECUTION_RETENTION_CRON`. O lote deve estar entre 1 e 10.000; o período
de retenção precisa ser de pelo menos um dia e o cron deve ser uma expressão
válida do Spring. Os testes desabilitam explicitamente o agendamento.

O script `backend/database/install/004_create_ih_execution.sql` cria a tabela
de histórico e seus índices, incluindo `IX_IH_EXECUTION_FINISHED_AT`, em novas
instalações. Não é necessário executar também a migração para essas instalações.

Para bancos existentes anteriores a essa alteração, a migração é
`migration/002_add_ih_execution_finished_at_index`. Ela verifica se o índice já
existe antes de criá-lo. Essa migração já foi executada no Oracle Cloud. O índice
em `FINISHED_AT` atende a busca pela data de corte; os demais índices são
voltados à ordenação por início e aos filtros do histórico.

## Principais APIs

### Públicas

``` http
GET  /api/health
GET  /api/environments
POST /api/auth/login
```

### Sessão

``` http
GET /api/auth/me
PUT /api/auth/password
```

### Integrações

``` http
GET    /api/integrations
GET    /api/integrations/{id}
POST   /api/integrations
PUT    /api/integrations/{id}
DELETE /api/integrations/{id}
```

A rota abaixo pertence ao mecanismo legado da V1 e será tratada durante
a migração:

``` http
POST /api/integrations/{id}/api-key
```

### Credenciais

``` http
GET  /api/integrations/{integrationId}/credentials
GET  /api/integrations/{integrationId}/credentials/{credentialId}

POST /api/integrations/{integrationId}/credentials
PUT  /api/integrations/{integrationId}/credentials/{credentialId}
PUT  /api/integrations/{integrationId}/credentials/{credentialId}/active

GET  /api/integrations/{integrationId}/credentials/{credentialId}/api-key
POST /api/integrations/{integrationId}/credentials/{credentialId}/api-key
```

### Endpoints

``` http
GET    /api/endpoints
GET    /api/endpoints/{id}
GET    /api/endpoints/integration/{integrationId}
POST   /api/endpoints
PUT    /api/endpoints/{id}
DELETE /api/endpoints/{id}
```

### Usuários

As rotas `/api/users/**` são administrativas e restritas ao perfil
Administrador.

------------------------------------------------------------------------

## Health check e documentação

Health check:

``` http
GET /api/health
```

Resposta esperada:

``` json
{
  "status": "OK",
  "database": "Online"
}
```

OpenAPI:

``` text
http://localhost:8081/v3/api-docs
```

Swagger UI:

``` text
http://localhost:8081/swagger-ui/index.html
```

Os endpoints dinâmicos são adicionados automaticamente à especificação
OpenAPI com base nas configurações persistidas no Oracle.

------------------------------------------------------------------------

## Executando localmente

### Backend

Windows:

``` powershell
cd backend
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

Backend:

``` text
http://localhost:8081
```

### Frontend

``` bash
cd frontend
npm install
npm run dev
```

Frontend:

``` text
http://localhost:5175
```

O Vite encaminha `/api` para o backend local em `localhost:8081`.

### Frontend Angular

``` bash
cd frontend-angular
npm ci
npm start
```

A interface Angular fica em `http://localhost:4200` e usa o mesmo backend,
via proxy `/api`.

------------------------------------------------------------------------

## Validação

### Backend

Windows:

``` powershell
cd backend
.\mvnw.cmd clean verify
```

Linux / Git Bash:

``` bash
cd backend
./mvnw clean verify
```

### Frontend

``` bash
cd frontend
npm run lint
npm run test
npm run build
```

``` bash
cd frontend-angular
npm run lint
npm test
npm run build
```

Os testes Angular usam Vitest e o executor de testes do Angular CLI; cobrem
sessão e guards, interceptor HTTP, login, serviços de API, formulários,
validação dos parâmetros NUMBER/DATE/TIMESTAMP, chamada de endpoint e
respostas concorrentes do histórico e o contrato padronizado de erros da API.
Na validação da etapa 2.14, `npm run lint`, `npm test` (131 testes em 29
arquivos) e `npm run build` passaram. O bundle inicial de produção ficou em
693,88 kB, abaixo do aviso de 750 kB.

------------------------------------------------------------------------

## CI

O workflow:

``` text
.github/workflows/validate.yml
```

é executado em `push` e `pull_request` para `main`, além de permitir
execução manual.

Ele valida:

``` text
Backend
  Java 21
  Maven clean verify

Frontend
  Node 24
  npm ci
  lint
  testes
  build

Frontend Angular
  Node 24
  npm ci
  lint
  testes Vitest
  build
```

------------------------------------------------------------------------

## Segurança

Entre os controles atualmente adotados estão:

-   JWT stateless nas APIs administrativas;
-   BCrypt para senhas;
-   RBAC por operação;
-   API Key opcional por integração;
-   AES-256-GCM para proteção reversível das credenciais de integração
    da V2;
-   chave mestra de criptografia fora do banco e do repositório;
-   credenciais de integração restritas a `ADMIN` e `CREATOR`;
-   API Keys omitidas das listagens;
-   bind parameters;
-   validação de parâmetros antes do banco;
-   execução dinâmica restrita a `SELECT`;
-   bloqueio de comentários, `;` e `FOR UPDATE`;
-   limite de resultados;
-   CORS configurável por ambiente;
-   HTTPS no ambiente publicado;
-   segredos e credenciais fora do repositório;
-   tratamento centralizado de erros.

A revisão estática e os controles implementados na etapa V2 2.16 estão
descritos em [docs/security-review-2.16.md](docs/security-review-2.16.md),
incluindo a matriz de autorização, o comportamento do JWT, controles de senha,
proteção de consultas e riscos que ainda dependem da configuração do ambiente.

------------------------------------------------------------------------

## Estrutura resumida

``` text
integration-hub/
├── .github/workflows/
├── backend/
│   ├── database/install/
│   ├── src/main/java/br/com/integrationhub/
│   │   ├── auth/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── exception/
│   │   ├── integration/
│   │   ├── security/
│   │   ├── service/
│   │   └── user/
│   └── src/test/
│
├── migration/
│   └── 002_add_ih_execution_finished_at_index
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── utils/
│
├── frontend-angular/
│   ├── src/app/core/
│   ├── src/app/features/
│   ├── src/app/layout/
│   └── src/app/shared/
│
└── README.md
```

------------------------------------------------------------------------

## Status

### V1

A **V1 está fechada, funcional e publicada em cloud**.

Ela contempla:

-   CRUD administrativo de integrações e endpoints;
-   endpoints dinâmicos `GET`;
-   SQL parametrizado e execução segura;
-   parâmetros `VARCHAR2`, `NUMBER`, `DATE` e `TIMESTAMP`;
-   resolução dinâmica de `basePath + path`;
-   autenticação administrativa com JWT;
-   usuários persistidos no Oracle;
-   RBAC `A/C/U`;
-   senha temporária, troca obrigatória e reset;
-   autenticação `NONE` ou `API_KEY` por integração;
-   OpenAPI/Swagger;
-   frontend administrativo React;
-   testes automatizados e CI;
-   execução local e publicação em OCI;
-   Oracle Autonomous Database;
-   frontend e backend publicados com HTTPS.

### V2 --- em desenvolvimento

A V2 concentra-se em três evoluções principais:

1.  **Múltiplas credenciais/API Keys por integração**
2.  **Histórico e observabilidade das execuções**
3.  **Bootstrap de instalação e garantia de pelo menos um Administrador
    ativo**

#### Progresso

``` text
✓ Modelo Oracle de múltiplas credenciais
✓ Modelo/repository Java
✓ Criptografia AES-256-GCM
✓ Backend administrativo de credenciais
✓ Criar/listar/consultar/renomear credenciais
✓ Ativar/desativar credenciais
✓ Consultar e regenerar API Key
✓ Proteção ADMIN/CREATOR
✓ Testes automatizados do backend de credenciais
✓ Validação integrada com Oracle Cloud
✓ Histórico de execuções com filtros e paginação
✓ Retenção automática do histórico (V2 2.10)
✓ Bootstrap da primeira instalação (V2 2.11)
✓ Melhorias de segurança e configuração do bootstrap (V2 2.11.1)
✓ Proteção do último administrador ativo (V2 2.12)
✓ Tela de setup da primeira instalação (V2 2.13)
✓ Ajustes e equivalência da tela de setup (V2 2.13.1)
✓ Padronização das respostas de erro da API (V2 2.14)
✓ Ajustes complementares no tratamento de erros (V2 2.14.1)

→ Em andamento:
  autenticação dos endpoints dinâmicos pelas novas credenciais

○ Próximas etapas:
  frontend de gerenciamento de credenciais
  migração definitiva do mecanismo legado da V1
  testes finais e release v2.0.0
```

### Fora do escopo atual

-   endpoints dinâmicos `POST`, `PUT`, `PATCH` e `DELETE`;
-   respostas hierárquicas/agregadas;
-   mensageria;
-   processamento assíncrono;
-   Kubernetes;
-   OAuth2;
-   refresh token;
-   recursos avançados de escalabilidade distribuída.

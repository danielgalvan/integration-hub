import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { catchError, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
import { AuthApiService } from '../../../core/auth/auth-api.service';
import { Environment } from '../../../core/models/auth.models';
import { SessionService } from '../../../core/auth/session.service';

type SetupAvailability = 'checking' | 'available' | 'unavailable' | 'error';

@Component({
  selector: 'ihub-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatCardModule, MatFormFieldModule, MatIconModule, MatInputModule, MatProgressSpinnerModule, MatSelectModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private readonly api = inject(AuthApiService);
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  readonly environments = signal<Environment[]>([]);
  readonly loadingEnvironments = signal(true);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly setupAvailability = signal<SetupAvailability>('checking');
  readonly setupMessage = signal('');
  readonly form = this.fb.nonNullable.group({
    environment: ['', Validators.required],
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  constructor() {
    const navigationState = this.router.getCurrentNavigation()?.extras.state as {
      setupSuccess?: boolean;
      setupUnavailable?: boolean;
      setupConflict?: boolean;
      passwordChanged?: boolean;
    } | undefined;
    if (navigationState?.passwordChanged) {
      this.setupMessage.set('Senha alterada. Entre novamente com a nova senha.');
    } else if (navigationState?.setupSuccess) {
      this.setupMessage.set('Administrador criado. Agora você já pode entrar com as credenciais definidas.');
    } else if (navigationState?.setupConflict) {
      this.setupMessage.set('A configuração inicial deste ambiente já foi concluída. Utilize a tela de login para acessar o sistema.');
    } else if (navigationState?.setupUnavailable) {
      this.setupMessage.set('A configuração inicial não está disponível neste ambiente.');
    }

    const requestedEnvironment = this.route.snapshot.queryParamMap.get('environment');
    this.form.controls.environment.disable({ emitEvent: false });
    this.api.environments().pipe(takeUntilDestroyed()).subscribe({
      next: environments => {
        this.environments.set(environments);
        const selected = environments.find(environment => environment.id === requestedEnvironment)
          ?? environments[0];
        if (selected) {
          this.form.controls.environment.setValue(selected.id);
          this.form.controls.environment.enable({ emitEvent: false });
        }
        if (!environments.length) this.error.set('Nenhum ambiente está disponível para acesso.');
        this.loadingEnvironments.set(false);
      },
      error: error => {
        this.error.set(error.error?.message || 'Não foi possível carregar os ambientes.');
        this.loadingEnvironments.set(false);
      },
    });

    this.form.controls.environment.valueChanges.pipe(
      startWith(this.form.controls.environment.value),
      distinctUntilChanged(),
      switchMap(environment => {
        if (!environment) return of('checking' as const);
        this.setupAvailability.set('checking');
        return this.api.setupStatus(environment).pipe(
          map(status => status.available ? 'available' as const : 'unavailable' as const),
          catchError(() => of('error' as const)),
        );
      }),
      takeUntilDestroyed(),
    ).subscribe(status => this.setupAvailability.set(status));
  }

  submit(): void {
    if (this.form.invalid || this.loading()) { this.form.markAllAsTouched(); return; }
    const value = this.form.getRawValue();
    const selected = this.environments().find(environment => environment.id === value.environment);
    if (!selected) { this.error.set('Selecione um ambiente válido.'); return; }
    this.loading.set(true);
    this.error.set('');
    this.api.login(value.username.trim(), value.password, selected.id).subscribe({
      next: response => {
        this.session.save(response, selected.id, selected.name);
        void this.router.navigateByUrl(response.passwordChangeRequired ? '/change-password' : '/integrations');
      },
      error: error => {
        this.error.set(error.error?.message || 'Não foi possível realizar o login. Verifique usuário, senha e ambiente.');
        this.loading.set(false);
      },
    });
  }
}

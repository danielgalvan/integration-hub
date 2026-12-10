import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, distinctUntilChanged, map, Observable, of, switchMap } from 'rxjs';
import { AuthApiService } from '../../../core/auth/auth-api.service';
import { passwordPolicyValidator } from '../../../core/auth/password-policy';
import { InitialAdminRequest } from '../../../core/models/setup.models';
import { getApiErrorPayload } from '../../../core/http/api-error';

type SetupStatus = 'checking' | 'available' | 'unavailable' | 'error';

interface SetupStatusResult {
  environment: string;
  available: boolean;
  failed: boolean;
}

function passwordConfirmationValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmation = control.get('confirmPassword')?.value;
  return confirmation && password !== confirmation ? { passwordMismatch: true } : null;
}

@Component({
  selector: 'ihub-setup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatCardModule, MatFormFieldModule, MatIconModule, MatInputModule, MatProgressSpinnerModule],
  templateUrl: './setup.component.html',
  styleUrl: './setup.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SetupComponent {
  private readonly api = inject(AuthApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  readonly environment = signal('');
  readonly status = signal<SetupStatus>('checking');
  readonly loading = signal(false);
  readonly error = signal('');
  readonly showPassword = signal(false);
  readonly showConfirmPassword = signal(false);
  readonly confirmPasswordErrorMatcher: ErrorStateMatcher = {
    isErrorState: (control, form) => Boolean(
      control
      && (control.invalid || control.parent?.hasError('passwordMismatch'))
      && (control.touched || form?.submitted),
    ),
  };
  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(200)]],
    email: ['', [Validators.email, Validators.maxLength(200)]],
    password: ['', passwordPolicyValidator],
    confirmPassword: ['', Validators.required],
    setupToken: ['', [Validators.required, Validators.minLength(32), Validators.maxLength(512)]],
  }, { validators: passwordConfirmationValidator });

  constructor() {
    this.route.queryParamMap.pipe(
      map(params => params.get('environment') ?? ''),
      distinctUntilChanged(),
      switchMap(environment => {
        if (this.environment() && this.environment() !== environment) {
          this.clearSensitiveFields();
          this.error.set('');
        }
        this.environment.set(environment);
        this.status.set('checking');
        return this.checkStatus(environment);
      }),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(result => this.applyStatus(result));
  }

  retry(): void {
    const environment = this.environment();
    this.status.set('checking');
    this.error.set('');
    this.checkStatus(environment)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(result => this.applyStatus(result));
  }

  submit(): void {
    if (this.status() !== 'available' || this.loading()) return;
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }

    const value = this.form.getRawValue();
    const username = value.username.trim();
    const name = value.name.trim();
    const submittedEnvironment = this.environment();
    if (!username || !name) { this.form.markAllAsTouched(); return; }

    const request: InitialAdminRequest = {
      environment: submittedEnvironment,
      username,
      name,
      email: value.email.trim(),
      password: value.password,
      setupToken: value.setupToken,
    };

    this.loading.set(true);
    this.error.set('');
    this.api.createInitialAdmin(request)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.clearSensitiveFields();
          this.loading.set(false);
          void this.router.navigate(['/login'], {
            queryParams: { environment: submittedEnvironment },
            state: { setupSuccess: true },
          });
        },
        error: error => {
          this.loading.set(false);
          const apiError = getApiErrorPayload(error);
          if (
            error.status === 409
            && (apiError?.code === 'SETUP_ALREADY_COMPLETED' || apiError?.codeProvided === false)
          ) {
            this.clearSensitiveFields();
            this.navigateToLogin(submittedEnvironment, { setupConflict: true });
            return;
          }
          if (this.environment() !== submittedEnvironment) return;
          this.error.set(this.submissionErrorMessage(error));
        },
      });
  }

  backToLogin(): void {
    this.clearSensitiveFields();
    void this.router.navigate(['/login'], {
      queryParams: this.environment() ? { environment: this.environment() } : {},
    });
  }

  private checkStatus(environment: string): Observable<SetupStatusResult> {
    if (!environment) {
      return of({ environment, available: false, failed: false });
    }
    return this.api.setupStatus(environment).pipe(
      map(status => ({ environment, available: status.available, failed: false })),
      catchError(() => of({ environment, available: false, failed: true })),
    );
  }

  private applyStatus(result: SetupStatusResult): void {
    if (result.environment !== this.environment()) return;
    if (!result.environment) {
      this.navigateToLogin('');
      return;
    }
    if (result.failed) {
      this.status.set('error');
      return;
    }
    if (!result.available) {
      this.status.set('unavailable');
      this.navigateToLogin(result.environment, { setupUnavailable: true });
      return;
    }
    this.status.set('available');
  }

  private navigateToLogin(
    environment: string,
    state?: { setupUnavailable?: boolean; setupConflict?: boolean },
  ): void {
    void this.router.navigate(['/login'], {
      queryParams: environment ? { environment } : {},
      ...(state ? { state } : {}),
    });
  }

  private submissionErrorMessage(error: { status?: number }): string {
    if (error.status === 400) {
      return getApiErrorPayload(error)?.message || 'Confira os dados informados e tente novamente.';
    }
    if (error.status === 409) {
      return getApiErrorPayload(error)?.message || 'Não foi possível concluir a configuração inicial. Tente novamente.';
    }
    if (error.status === 403) {
      return 'A configuração inicial não foi autorizada. Verifique o token configurado.';
    }
    if (error.status === 0) {
      return 'Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.';
    }
    return 'Não foi possível concluir a configuração inicial. Tente novamente.';
  }

  private clearSensitiveFields(): void {
    this.form.controls.password.reset('');
    this.form.controls.confirmPassword.reset('');
    this.form.controls.setupToken.reset('');
    this.showPassword.set(false);
    this.showConfirmPassword.set(false);
  }
}

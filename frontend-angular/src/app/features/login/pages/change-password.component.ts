import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthApiService } from '../../../core/auth/auth-api.service';
import {
  PASSWORD_MAXIMUM_LENGTH,
  PASSWORD_MAXIMUM_UTF8_BYTES,
  PASSWORD_MINIMUM_LENGTH,
  passwordPolicyValidator,
} from '../../../core/auth/password-policy';
import { SessionService } from '../../../core/auth/session.service';
import { getApiErrorPayload } from '../../../core/http/api-error';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatCardModule, MatFormFieldModule, MatIconModule, MatInputModule, MatProgressSpinnerModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChangePasswordComponent {
  private readonly api = inject(AuthApiService);
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  readonly passwordMinimumLength = PASSWORD_MINIMUM_LENGTH;
  readonly passwordMaximumLength = PASSWORD_MAXIMUM_LENGTH;
  readonly passwordMaximumUtf8Bytes = PASSWORD_MAXIMUM_UTF8_BYTES;
  readonly loading = signal(false);
  readonly error = signal('');
  readonly form = this.fb.nonNullable.group({
    password: ['', passwordPolicyValidator],
    confirmation: ['', Validators.required],
  });

  submit(): void {
    const value = this.form.getRawValue();
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    if (value.password !== value.confirmation) {
      this.error.set('As senhas não conferem.');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.api.changePassword(value.password)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          const environment = this.session.environment();
          this.session.clear();
          void this.router.navigate(['/login'], {
            queryParams: environment ? { environment } : {},
            state: { passwordChanged: true },
          });
        },
        error: error => {
          this.error.set(getApiErrorPayload(error)?.message || 'Não foi possível alterar a senha.');
          this.loading.set(false);
        },
      });
  }

  logout(): void {
    this.session.clear();
    void this.router.navigateByUrl('/login');
  }
}

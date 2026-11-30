import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, distinctUntilChanged, map, Observable, of, switchMap } from 'rxjs';
import { AuthApiService } from '../../../core/auth/auth-api.service';
import { InitialAdminRequest } from '../../../core/models/setup.models';

type SetupStatus = 'checking' | 'available' | 'unavailable' | 'error';

interface SetupStatusResult {
  environment: string;
  available: boolean;
  failed: boolean;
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
  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(200)]],
    email: ['', [Validators.email, Validators.maxLength(200)]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(128)]],
    setupToken: ['', [Validators.required, Validators.minLength(32), Validators.maxLength(512)]],
  });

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
    if (!username || !name) { this.form.markAllAsTouched(); return; }

    const request: InitialAdminRequest = {
      environment: this.environment(),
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
            queryParams: { environment: this.environment() },
            state: { setupSuccess: true },
          });
        },
        error: error => {
          this.loading.set(false);
          if (error.status === 409) {
            this.clearSensitiveFields();
            this.navigateToLogin(true);
            return;
          }
          this.error.set(error.error?.message || 'Não foi possível concluir a configuração inicial.');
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
      this.navigateToLogin(false);
      return;
    }
    if (result.failed) {
      this.status.set('error');
      return;
    }
    if (!result.available) {
      this.status.set('unavailable');
      this.navigateToLogin(true);
      return;
    }
    this.status.set('available');
  }

  private navigateToLogin(unavailable: boolean): void {
    void this.router.navigate(['/login'], {
      queryParams: this.environment() ? { environment: this.environment() } : {},
      ...(unavailable ? { state: { setupUnavailable: true } } : {}),
    });
  }

  private clearSensitiveFields(): void {
    this.form.controls.password.reset('');
    this.form.controls.setupToken.reset('');
  }
}

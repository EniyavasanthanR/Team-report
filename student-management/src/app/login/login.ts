import { Component, inject, signal } from '@angular/core';
import {
  ReactiveFormsModule,
  NonNullableFormBuilder,
  Validators
} from '@angular/forms';
import { Router, RouterLink} from '@angular/router';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  authService = inject(AuthService);
  router = inject(Router);
  fb = inject(NonNullableFormBuilder);

  loading = signal(false);
  errorMessage = signal('');

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    const credentials = this.loginForm.getRawValue();

    this.authService.login(
      credentials.email,
      credentials.password
    ).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/students']);
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Invalid email or password.');

        this.loading.set(false);
      }
    });
  }
}
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import {
  ReactiveFormsModule,
  NonNullableFormBuilder,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../auth';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  authService = inject(AuthService);
  router = inject(Router);
  fb = inject(NonNullableFormBuilder);
  private cdr = inject(ChangeDetectorRef);

  loading = false;
  errorMessage = '';
  successMessage = '';

  registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    password_confirmation: ['', Validators.required]
  });

  register(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const formData = this.registerForm.getRawValue();

    if (formData.password !== formData.password_confirmation) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.register(
      formData.name,
      formData.email,
      formData.password,
      formData.password_confirmation
    ).subscribe({
      next: (response) => {
        this.successMessage = response.message;
        this.loading = false;
        this.cdr.markForCheck();

        this.router.navigate(['/login']);
      },
      error: (error) => {
        const validationErrors = error.error?.errors;

        if (validationErrors) {
          this.errorMessage = Object.values(validationErrors)
            .flat()
            .join(' ');
        } else {
          this.errorMessage =
            error.error?.message || 'Registration failed. Please try again.';
        }

        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }
}
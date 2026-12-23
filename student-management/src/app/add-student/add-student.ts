
import { Component, inject, OnInit, signal } from '@angular/core';
import {
  ReactiveFormsModule,
  NonNullableFormBuilder,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { StudentService } from '../student';
import type { Course } from '../models/student';

@Component({
  selector: 'app-add-student',
  imports: [ReactiveFormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css'
})
export class AddStudent implements OnInit {
  studentService = inject(StudentService);
  router = inject(Router);
  fb = inject(NonNullableFormBuilder);

  courses = signal<Course[]>([]);

  errorMessage = signal('');
  loading = signal(false);

  studentForm = this.fb.group({
    name: ['', Validators.required],
    age: [1, [
      Validators.required,
      Validators.min(1),
      Validators.max(25)
    ]],
    email: ['', [Validators.required, Validators.email]],
    phone_number: ['', [
      Validators.required,
      Validators.pattern(/^[0-9]{10}$/)
    ]],
    course_id: [0, [
      Validators.required,
      Validators.min(1)
    ]]
  });

  ngOnInit(): void {
    this.studentService.getCourses().subscribe({
      next: (data) => {
        this.courses.set(data);
      },
      error: () => {
        this.errorMessage.set('Unable to load courses.');
      }
    });
  }

  addStudent(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const student = this.studentForm.getRawValue();

    this.loading.set(true);
    this.errorMessage.set('');

    this.studentService.addStudent(student)
      .pipe(
        finalize(() => {
          this.loading.set(false);
        })
      )
      .subscribe({
        next: () => {
          this.router.navigate(['/students']);
        },
        error: (error) => {
          const validationErrors = error.error?.errors;

          if (validationErrors) {
            this.errorMessage.set(Object.values(validationErrors)
              .flat()
              .join(' '));
          } else {
            this.errorMessage.set(error.error?.message || 'Unable to add student. Please try again.');
          }

          this.loading.set(false);
        }
      });
  }

  cancel(): void {
    this.router.navigate(['/students']);
  }
}

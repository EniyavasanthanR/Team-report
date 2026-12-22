
import { Component, inject, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  NonNullableFormBuilder,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { StudentService } from '../student';
import type { Course } from '../models/student';

@Component({
  selector: 'app-add-student',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css'
})
export class AddStudent implements OnInit {
  studentService = inject(StudentService);
  router = inject(Router);
  fb = inject(NonNullableFormBuilder);

  courses: Course[] = [];

  errorMessage = '';
  loading = false;

  studentForm = this.fb.group({
    name: ['', Validators.required],
    age: [1, [
      Validators.required,
      Validators.min(1),
      Validators.max(25)
    ]],
    email: ['', [Validators.required, Validators.email]],
    phone_number: ['', [
      Validators.maxLength(20)
    ]],
    course_id: [0, [
      Validators.required,
      Validators.min(1)
    ]]
  });

  ngOnInit(): void {
    this.studentService.getCourses().subscribe({
      next: (data) => {
        this.courses = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load courses.';
      }
    });
  }

  addStudent(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const student = this.studentForm.getRawValue();

    if (student.age >= 18 && !student.phone_number.trim()) {
      this.studentForm.controls.phone_number.setErrors({
        required: true
      });

      this.studentForm.controls.phone_number.markAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.studentService.addStudent(student)
      .pipe(
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({
        next: () => {
          this.router.navigate(['/students']);
        },
        error: (error) => {
          const validationErrors = error.error?.errors;

          if (validationErrors) {
            this.errorMessage = Object.values(validationErrors)
              .flat()
              .join(' ');
          } else {
            this.errorMessage =
              error.error?.message || 'Unable to add student. Please try again.';
          }
        }
      });
  }
}

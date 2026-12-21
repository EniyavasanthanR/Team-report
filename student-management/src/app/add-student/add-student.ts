import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { StudentService } from '../student';

@Component({
  selector: 'app-add-student',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css'
})
export class AddStudent {
  studentService = inject(StudentService);
  router = inject(Router);
  fb = inject(NonNullableFormBuilder);

  courses = ['Computer Science', 'Artificial Intelligence', 'Data Science'];

  errorMessage = '';
  loading = false;

  studentForm = this.fb.group({
    name: ['', Validators.required],
    age: [0, [Validators.required, Validators.min(1)]],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    course: ['', Validators.required]
  });

  addStudent(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.studentService.addStudent(this.studentForm.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['/students']);
      },
      error: () => {
        this.errorMessage = 'Unable to add student. Please try again.';
        this.loading = false;
      }
    });
  }
}
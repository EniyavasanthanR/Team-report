
import { Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { StudentService } from '../student';
import type { Course } from '../models/student';

@Component({
  selector: 'app-edit-student',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-student.html',
  styleUrl: './edit-student.css'
})
export class EditStudent implements OnInit {
  studentService = inject(StudentService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  fb = inject(NonNullableFormBuilder);

  courses = signal<Course[]>([]);

  errorMessage = signal('');
  serverErrors = signal<Record<string, string>>({});
  loading = signal(false);
  studentId = 0;

  studentForm = this.fb.group({
    name: ['', Validators.required],
    age: [1, [Validators.required, Validators.min(1)]],
    email: ['', [Validators.required, Validators.email]],
    phone_number: ['', [
      Validators.required,
      Validators.pattern(/^[0-9]{10}$/)
    ]],
    course_id: [0, [Validators.required, Validators.min(1)]]
  });

  ngOnInit(): void {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadCourses();
    this.loadStudent();
  }

  loadCourses(): void {
    this.studentService.getCourses().subscribe({
      next: (data) => {
        this.courses.set(data);
      },
      error: () => {
        this.errorMessage.set('Unable to load courses.');
      }
    });
  }

  loadStudent(): void {
    this.studentService.getStudentById(this.studentId).subscribe({
      next: (student) => {
        this.studentForm.patchValue({
          name: student.name,
          age: student.age,
          email: student.email,
          phone_number: student.phone_number ?? '',
          course_id: student.course_id
        });
      },
      error: () => {
        this.router.navigate(['/students']);
      }
    });
  }

  updateStudent(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.serverErrors.set({});
    this.errorMessage.set('');

    this.studentService.updateStudent(
      this.studentId,
      this.studentForm.getRawValue()
    ).subscribe({
      next: () => {
        this.router.navigate(['/students']);
      },
      error: (error) => {
      const validationErrors = error.error?.errors;

      this.serverErrors.set({});

      if (validationErrors) {
        for (const field in validationErrors) {
          this.serverErrors.update(e => ({ ...e, [field]: validationErrors[field][0] }));
        }
      } else {
        this.errorMessage.set(error.error?.message || 'Unable to update student. Please try again.');
      }

      this.loading.set(false);
    }
    });
  }

  cancel(): void {
    this.router.navigate(['/students']);
  }
}

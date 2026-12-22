
import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { StudentService } from '../student';
import type { Course } from '../models/student';

@Component({
  selector: 'app-edit-student',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-student.html',
  styleUrl: './edit-student.css'
})
export class EditStudent implements OnInit {
  studentService = inject(StudentService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  fb = inject(NonNullableFormBuilder);

  courses: Course[] = [];

  errorMessage = '';
  loading = false;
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
        this.courses = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load courses.';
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

    this.loading = true;
    this.errorMessage = '';

    this.studentService.updateStudent(
      this.studentId,
      this.studentForm.getRawValue()
    ).subscribe({
      next: () => {
        this.router.navigate(['/students']);
      },
      error: () => {
        this.errorMessage = 'Unable to update student. Please try again.';
        this.loading = false;
      }
    });
  }
}

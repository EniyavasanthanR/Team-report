import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { StudentService } from '../student';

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

  courses = ['Computer Science', 'Artificial Intelligence', 'Data Science'];

  errorMessage = '';
  loading = false;
  studentId = 0;

  studentForm = this.fb.group({
    name: ['', Validators.required],
    age: [1, [Validators.required, Validators.min(1)]],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    course: ['', Validators.required]
  });

  ngOnInit(): void {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    this.studentService.getStudentById(this.studentId).subscribe({
      next: (student) => {
        this.studentForm.patchValue({
          name: student.name,
          age: student.age,
          email: student.email,
          mobile: student.mobile,
          course: student.course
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

    const updatedStudent = {
      id: this.studentId,
      ...this.studentForm.getRawValue()
    };

    this.studentService.updateStudent(updatedStudent).subscribe({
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
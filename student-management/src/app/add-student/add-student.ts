import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import type { Student } from '../models/student';
import { StudentService } from '../student';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css'
})
export class AddStudent {
  studentService = inject(StudentService);
  router = inject(Router);

  newStudent: Student = {
    id: 0,
    name: '',
    age: 0,
    email: '',
    course: ''
  };

  courses = [
    'Computer Science',
    'Artificial Intelligence',
    'Data Science'
  ];

  addStudent(): void {
    this.studentService.addStudent({ ...this.newStudent });
    this.router.navigate(['/students']);
  }
}


import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import type { Student } from '../models/student';
import { StudentService } from '../student';

@Component({
  selector: 'app-edit-student',
  imports: [FormsModule, RouterLink],
  templateUrl: './edit-student.html',
  styleUrl: './edit-student.css'
})
export class EditStudent implements OnInit {
  studentService = inject(StudentService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  student: Student = {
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

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    const existingStudent = this.studentService.getStudentById(id);

    if (existingStudent) {
      this.student = { ...existingStudent };
    } else {
      this.router.navigate(['/students']);
    }
  }

  updateStudent(): void {
    this.studentService.updateStudent({ ...this.student });
    this.router.navigate(['/students']);
  }
}

import { Component } from '@angular/core';
import type { Student } from '../models/student';
import { StudentDetails } from '../student-details/student-details';

@Component({
  selector: 'app-student-list',
  imports: [StudentDetails],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  students: Student[] = [
    {
      id: 1,
      name: 'Arun Kumar',
      age: 22,
      email: 'arun@example.com',
      course: 'Computer Science'
    },
    {
      id: 2,
      name: 'Eniyan Ravi',
      age: 21,
      email: 'eniyavasanthan.r@knackforge.com',
      course: 'Artificial Intelligence'
    },
    {
      id: 3,
      name: 'Rahul Kumar',
      age: 23,
      email: 'rahul@example.com',
      course: 'Data Science'
    }
  ];

  selectedStudent: Student | null = this.students[0];

  selectStudent(student: Student): void {
    this.selectedStudent = student;
  }
}
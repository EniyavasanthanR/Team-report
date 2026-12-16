import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import type { Student } from '../models/student';
import { StudentService } from '../student';
import { StudentDetails } from '../student-details/student-details';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, TitleCasePipe, StudentDetails],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  studentService = inject(StudentService);

  students: Student[] = this.studentService.getStudents();

  newStudent: Student = {
    id: 0,
    name: '',
    age: 0,
    email: '',
    course: ''
  };

  searchText: string = '';
  selectedCourse: string = 'All';

  selectedStudent: Student | null = null;

  courses: string[] = [
    'Computer Science',
    'Artificial Intelligence',
    'Data Science'
  ];

  registerStudent(): void {
    this.studentService.addStudent({ ...this.newStudent });

    this.newStudent = {
      id: 0,
      name: '',
      age: 0,
      email: '',
      course: ''
    };

    this.students = this.studentService.getStudents();
  }

  selectStudent(student: Student): void {
    this.selectedStudent = student;
  }

  deleteStudent(id: number): void {
    this.studentService.deleteStudent(id);

    this.students = this.studentService.getStudents();

    if (this.selectedStudent?.id === id) {
      this.selectedStudent = null;
    }
  }

  get filteredStudents(): Student[] {
    return this.students.filter(student => {
      const matchesSearch =
        student.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        student.email.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCourse =
        this.selectedCourse === 'All' ||
        student.course === this.selectedCourse;

      return matchesSearch && matchesCourse;
    });
  }
}
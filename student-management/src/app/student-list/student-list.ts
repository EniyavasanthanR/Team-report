import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import type { Student } from '../models/student';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, TitleCasePipe],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  // Existing student records
  students: Student[] = [
    { id: 1, name: 'Arun Kumar', age: 22, email: 'arun@example.com', course: 'Computer Science' },
    { id: 2, name: 'Priya Ravi', age: 21, email: 'priya@example.com', course: 'Artificial Intelligence' },
    { id: 3, name: 'Rahul Kumar', age: 23, email: 'rahul@example.com', course: 'Data Science' }
  ];

  // Registration form fields
  newStudent: Student = {
    id: 0,
    name: '',
    age: 0,
    email: '',
    course: ''
  };

  // Search and filter fields
  searchText: string = '';
  selectedCourse: string = 'All';

  courses: string[] = [
    'Computer Science',
    'Artificial Intelligence',
    'Data Science'
  ];

  // Register a new student
  registerStudent(): void {
    const student: Student = {
      ...this.newStudent,
      id: this.students.length > 0
        ? Math.max(...this.students.map(s => s.id)) + 1
        : 1
    };

    this.students.push(student);

    // Clear the form
    this.newStudent = {
      id: 0,
      name: '',
      age: 0,
      email: '',
      course: ''
    };
  }

  // Search and filter students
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
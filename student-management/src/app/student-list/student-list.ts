import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import type { Student } from '../models/student';
import { StudentService } from '../student';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, TitleCasePipe, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {
  studentService = inject(StudentService);

  students: Student[] = this.studentService.getStudents();

  searchText = '';
  selectedCourse = 'All';

  courses = [
    'Computer Science',
    'Artificial Intelligence',
    'Data Science'
  ];

  deleteStudent(id: number): void {
    this.studentService.deleteStudent(id);
    this.students = this.studentService.getStudents();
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

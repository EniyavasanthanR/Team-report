import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import type { Student } from '../models/student';
import { StudentService } from '../student';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, TitleCasePipe, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {
  studentService = inject(StudentService);
  cdr = inject(ChangeDetectorRef);

  students: Student[] = [];
  searchText = '';
  selectedCourse = 'All';

  loading = false;
  errorMessage = '';

  courses = ['Computer Science', 'Artificial Intelligence', 'Data Science'];

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
  this.loading = true;
  this.errorMessage = '';
  this.cdr.markForCheck();

  this.studentService.getStudents()
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    )
    .subscribe({
      next: (data) => {
        this.students = data;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Unable to load students.';
        this.cdr.markForCheck();
      }
    });
}

  deleteStudent(id: number): void {
    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.loadStudents();
      },
      error: () => {
        this.errorMessage = 'Unable to delete student.';
      }
    });
  }

  get filteredStudents(): Student[] {
    return this.students.filter(student => {
      const matchesSearch =
        student.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        student.email.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCourse =
        this.selectedCourse === 'All' || student.course === this.selectedCourse;

      return matchesSearch && matchesCourse;
    });
  }
}
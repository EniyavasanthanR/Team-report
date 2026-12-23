import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import type { Student, Course } from '../models/student';
import { StudentService } from '../student';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, TitleCasePipe],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {
  studentService = inject(StudentService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  students: Student[] = [];
  courses: Course[] = [];

  searchText = '';
  selectedCourse = 'All';

  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadCourses();
    this.loadStudents();
  }

  loadCourses(): void {
    this.studentService.getCourses().subscribe({
      next: (data) => {
        this.courses = data;
      },
      error: (error) => {
        console.error('Course loading error:', error);
        this.errorMessage = 'Unable to load courses.';
      }
    });
  }

    public async loadStudents(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';

    try {
      const data = await firstValueFrom(
        this.studentService.getStudents()
      );

      this.students = data;

      console.log('Students loaded:', this.students);
    } catch (error) {
      console.error('Student loading error:', error);
      this.errorMessage = 'Unable to load students.';
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }



  deleteStudent(id: number): void {
    if (!confirm('Are you sure you want to delete this student?')) {
      return;
    }

    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.loadStudents();
      },
      error: (error) => {
        console.error('Delete error:', error);
        this.errorMessage = 'Unable to delete student.';
      }
    });
  }

  handleAction(event: Event, id: number): void {
    const action = (event.target as HTMLSelectElement).value;

    if (action === 'view') {
      this.router.navigate(['/students/view', id]);
    } else if (action === 'edit') {
      this.router.navigate(['/students/edit', id]);
    } else if (action === 'delete') {
      this.deleteStudent(id);
    }
  }

  get filteredStudents(): Student[] {
    return this.students.filter(student => {
      const matchesSearch =
        student.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        student.email.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCourse =
        this.selectedCourse === 'All' ||
        student.course_id === Number(this.selectedCourse);

      return matchesSearch && matchesCourse;
    });
  }
}

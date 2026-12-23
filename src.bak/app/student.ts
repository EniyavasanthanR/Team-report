
import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import type { Student, StudentInput, Course } from './models/student';

interface ApiResponse<T> {
  message?: string;
  data: T;
}

@Service()
export class StudentService {
  private http = inject(HttpClient);
  private coursesCache$: Observable<Course[]> | null = null;
  private apiUrl = 'http://127.0.0.1:8000/api';

  getStudents(): Observable<Student[]> {
    return this.http
      .get<ApiResponse<Student[]>>(`${this.apiUrl}/students`)
      .pipe(map(response => response.data));
  }

  getStudentById(id: number): Observable<Student> {
    return this.http
      .get<ApiResponse<Student>>(`${this.apiUrl}/students/${id}`)
      .pipe(map(response => response.data));
  }

  getCourses(): Observable<Course[]> {
    if (!this.coursesCache$) {
      this.coursesCache$ = this.http
        .get<ApiResponse<Course[]>>(`${this.apiUrl}/courses`)
        .pipe(
          map(response => response.data),
          shareReplay(1)
        );
    }

    return this.coursesCache$;
  }

  addStudent(student: StudentInput): Observable<Student> {
    return this.http
      .post<ApiResponse<Student>>(`${this.apiUrl}/students`, student)
      .pipe(map(response => response.data));
  }

  updateStudent(id: number, student: StudentInput): Observable<Student> {
    return this.http
      .put<ApiResponse<Student>>(`${this.apiUrl}/students/${id}`, student)
      .pipe(map(response => response.data));
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/students/${id}`);
  }
}

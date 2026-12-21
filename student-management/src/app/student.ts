import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { Student } from './models/student';

@Service()
export class StudentService {
  private http = inject(HttpClient);

  private studentsUrl = 'http://localhost:3000/students';

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.studentsUrl);
  }

  getStudentById(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.studentsUrl}/${id}`);
  }

  addStudent(student: Omit<Student, 'id'>): Observable<Student> {
    return this.http.post<Student>(this.studentsUrl, student);
  }

  updateStudent(student: Student): Observable<Student> {
    return this.http.put<Student>(
      `${this.studentsUrl}/${student.id}`,
      student
    );
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.studentsUrl}/${id}`);
  }
}

import { Service } from '@angular/core';
import type { Student as StudentModel } from './models/student';

@Service()
export class StudentService {
  students: StudentModel[] = [
    { id: 1, name: 'Arun Kumar', age: 22, email: 'arun@example.com', course: 'Computer Science' },
    { id: 2, name: 'Priya Sharma', age: 21, email: 'priya@example.com', course: 'Artificial Intelligence' },
    { id: 3, name: 'Rahul Kumar', age: 23, email: 'rahul@example.com', course: 'Data Science' }
  ];

  getStudents(): StudentModel[] {
    return this.students;
  }

  getStudentById(id: number): StudentModel | undefined {
    return this.students.find(student => student.id === id);
  }

  addStudent(student: StudentModel): void {
    student.id = this.students.length > 0
      ? Math.max(...this.students.map(s => s.id)) + 1
      : 1;

    this.students.push(student);
  }

  updateStudent(updatedStudent: StudentModel): void {
    const index = this.students.findIndex(
      student => student.id === updatedStudent.id
    );

    if (index !== -1) {
      this.students[index] = updatedStudent;
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(student => student.id !== id);
  }
}

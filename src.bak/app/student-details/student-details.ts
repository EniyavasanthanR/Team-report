import { Component, input, output } from '@angular/core';
import type { Student } from '../models/student';

@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {

  student = input<Student | null>(null);

  deleteStudent = output<number>();

}
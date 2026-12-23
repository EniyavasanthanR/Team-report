import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import type { Student } from '../models/student';
import { StudentService } from '../student';

@Component({
  selector: 'app-view-student',
  imports: [RouterLink],
  templateUrl: './view-student.html',
  styleUrl: './view-student.css'
})
export class ViewStudent implements OnInit {
  studentService = inject(StudentService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  student = signal<Student | undefined>(undefined);
  loading = signal(true);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.studentService.getStudentById(id).subscribe({
      next: (data) => {
        this.student.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.router.navigate(['/students']);
      }
    });
  }
}
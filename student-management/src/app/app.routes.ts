
import { Routes } from '@angular/router';

import { StudentList } from './student-list/student-list';
import { AddStudent } from './add-student/add-student';
import { EditStudent } from './edit-student/edit-student';
import { ViewStudent } from './view-student/view-student';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'students',
    pathMatch: 'full'
  },
  {
    path: 'students',
    component: StudentList
  },
  {
    path: 'students/add',
    component: AddStudent,
    canActivate: [authGuard]
  },
  {
    path: 'students/edit/:id',
    component: EditStudent,
    canActivate: [authGuard]
  },
  {
    path: 'students/view/:id',
    component: ViewStudent
  },
  {
    path: '**',
    redirectTo: 'students'
  }
];


import { Routes } from '@angular/router';

import { Login } from './login/login';
import { StudentList } from './student-list/student-list';
import { AddStudent } from './add-student/add-student';
import { EditStudent } from './edit-student/edit-student';
import { ViewStudent } from './view-student/view-student';

import { authGuard } from './auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    redirectTo: 'students',
    pathMatch: 'full'
  },
  {
    path: 'students',
    component: StudentList,
    canActivate: [authGuard]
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
    component: ViewStudent,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: 'students'
  }
];

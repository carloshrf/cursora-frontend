import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { StudentsComponent } from './pages/students/students.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { EnrollmentsComponent } from './pages/enrollments/enrollments.component';
import { AuditComponent } from './pages/audit/audit.component';

import { permissionGuard } from './guards/permission.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'dashboard', component: DashboardComponent },

  {
    path: 'students',
    component: StudentsComponent,
    canActivate: [permissionGuard],
    data: { permission: 'read:students' },
  },
  {
    path: 'courses',
    component: CoursesComponent,
    canActivate: [permissionGuard],
    data: { permission: 'read:courses' },
  },
  {
    path: 'enrollments',
    component: EnrollmentsComponent,
    canActivate: [permissionGuard],
    data: { permission: 'read:enrollments' },
  },
  {
    path: 'audit',
    component: AuditComponent,
    canActivate: [permissionGuard],
    data: { permission: 'read:audit' },
  },

  { path: '**', redirectTo: 'dashboard' },
];

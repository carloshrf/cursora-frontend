import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { StudentsComponent } from './pages/students/students.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { EnrollmentsComponent } from './pages/enrollments/enrollments.component';
import { AuditComponent } from './pages/audit/audit.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'students', component: StudentsComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'enrollments', component: EnrollmentsComponent },
  { path: 'audit', component: AuditComponent },
  { path: '**', redirectTo: 'dashboard' },
];

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentFeedComponent } from './student/student-feed.component';
import { TeacherAssignComponent } from './teacher/teacher-assign.component';
import { LoginComponent } from './auth/login.component';
import { AuthGuard } from './core/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'student', component: StudentFeedComponent, canActivate: [AuthGuard] },
  { path: 'teacher', component: TeacherAssignComponent, canActivate: [AuthGuard] },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

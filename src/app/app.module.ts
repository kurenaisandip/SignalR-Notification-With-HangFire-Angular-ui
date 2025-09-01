import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StudentFeedComponent } from './student/student-feed.component';
import { TeacherAssignComponent } from './teacher/teacher-assign.component';
import { LoginComponent } from './auth/login.component';
import { AuthInterceptor } from './core/auth.interceptor';
import { HttpErrorInterceptor } from './core/http-error.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    StudentFeedComponent,
    TeacherAssignComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

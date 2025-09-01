import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CreateAssignmentPayload {
  classId: number;
  subjectId: number;
  title: string;
  description?: string;
  dueDateUtc: string;
}

@Injectable({ providedIn: 'root' })
export class AssignmentService {
  constructor(private http: HttpClient) {}

  createAssignment(payload: CreateAssignmentPayload): Observable<unknown> {
    // TODO: Confirm the exact endpoint with backend if different
    return this.http.post(`${environment.apiBaseUrl}/api/teacher/assignments`, payload);
  }

  listMyAssignments(): Observable<unknown> {
    return this.http.get(`${environment.apiBaseUrl}/api/assignments/mine`);
  }
}



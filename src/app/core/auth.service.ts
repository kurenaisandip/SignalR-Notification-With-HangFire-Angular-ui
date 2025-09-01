import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

export type UserRole = 'student' | 'teacher';

export interface LoginRequest {
  username: string;
  password: string;
  role: UserRole;
}

export interface LoginResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'authToken';
  private readonly roleKey = 'userRole';

  readonly isAuthenticated$ = new BehaviorSubject<boolean>(this.hasToken());
  readonly role$ = new BehaviorSubject<UserRole | null>(this.getRole());

  constructor(private http: HttpClient, private router: Router) {}

  login(payload: LoginRequest): Observable<LoginResponse> {
    // Adjust login URL if needed
    return this.http.post<LoginResponse>(`${environment.apiBaseUrl}/api/Login/login`, payload).pipe(
      tap(res => {
        localStorage.setItem(this.tokenKey, res.token);
        localStorage.setItem(this.roleKey, payload.role);
        this.isAuthenticated$.next(true);
        this.role$.next(payload.role);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.roleKey);
    this.isAuthenticated$.next(false);
    this.role$.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRole(): UserRole | null {
    const value = localStorage.getItem(this.roleKey);
    return value === 'student' || value === 'teacher' ? value : null;
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
}



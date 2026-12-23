
import { Service, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, finalize, of, tap } from 'rxjs';

interface LoginResponse {
  message: string;
  token: string;
  token_type: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

interface RegisterResponse {
  message: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  private apiUrl = 'http://127.0.0.1:8000/api';

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      { email, password }
    ).pipe(
      tap(response => {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('token', response.token);
        }
      })
    );
  }

  register(
  name: string,
  email: string,
  password: string,
  password_confirmation: string
): Observable<RegisterResponse> {
  return this.http.post<RegisterResponse>(
    `${this.apiUrl}/register`,
    {
      name,
      email,
      password,
      password_confirmation
    }
  );
}

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('token');
    }

    return null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): Observable<unknown> {
    if (!isPlatformBrowser(this.platformId)) {
      return of(null);
    }

    const token = this.getToken();

    if (!token) {
      return of(null);
    }

    return this.http.post(
      `${this.apiUrl}/logout`,
      {}
    ).pipe(
      finalize(() => {
        localStorage.removeItem('token');
      })
    );
  }
}

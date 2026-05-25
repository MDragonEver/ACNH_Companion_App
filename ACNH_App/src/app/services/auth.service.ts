import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { CurrentUser } from '../auth/current-user.model';
import { catchError, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly authUrl = `${environment.apiUrl}/api/auth`;

  currentUser = signal<CurrentUser | undefined>(undefined);

  loadCurrentUser() {
    return this.http.get<CurrentUser>(`${this.authUrl}/me`).pipe(
      tap((currentUser) => this.currentUser.set(currentUser)),
      catchError(() => {
        this.currentUser.set(undefined);
        return of(undefined);
      }),
    );
  }

  login(email: string, password: string) {
    return this.http
      .post<CurrentUser>(`${this.authUrl}/login`, { email, password })
      .pipe(tap((currentUser) => this.currentUser.set(currentUser)));
  }

  register(username: string, email: string, password: string) {
    return this.http
      .post<CurrentUser>(`${this.authUrl}/register`, { username, email, password })
      .pipe(tap((currentUser) => this.currentUser.set(currentUser)));
  }

  logout() {
    return this.http
      .post(`${this.authUrl}/logout`, {})
      .pipe(tap(() => this.currentUser.set(undefined)));
  }
}

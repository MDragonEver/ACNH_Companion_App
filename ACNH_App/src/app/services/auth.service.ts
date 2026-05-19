import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { CurrentUser } from '../auth/current-user.model';
import { catchError, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  http = inject(HttpClient);
  baseUrl = environment.apiUrl;
  currentUser = signal(<CurrentUser | undefined>(undefined));
  
  loadCurrentUser() {
    return this.http
      .get<CurrentUser>(`${this.baseUrl}/users/me`)
      .pipe(
        tap((currentUser) => this.currentUser.set(currentUser)),
          catchError(() => {
            this.currentUser.set(undefined);
            return of(undefined);
          }) 
    );   
  }

  login(email: string, password: string) {
    return this.http
      .post<CurrentUser>(`${this.baseUrl}/users`, { email, password })
      .pipe(tap((currentUser) => this.currentUser.set(currentUser)));
  }

  register(username: string, password: string) {
    return this.http
      .post<CurrentUser>(`${this.baseUrl}/register`, { username, password })
      .pipe(tap((currentUser) => this.currentUser.set(currentUser)));
  }

    logout() {
    return this.http
      .post(`${this.baseUrl}/logout`, { })
      .pipe(tap(() => this.currentUser.set(undefined)) 
    );
  }
}

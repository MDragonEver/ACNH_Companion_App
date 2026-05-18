import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class userService {
  
  usersList$!: Observable<User>[];

  constructor(private http: HttpClient) { }
  
  private apiUrl = `http://localhost:3000/users`;

  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUserByEmail(email: string): Observable<User> {
    return this.http.get<User>(`this.apiUrl/${email}`);
  }

  login(email: string, password: string) {
    return this.http.get<User[]>(
    `${this.apiUrl}?email=${email}&password=${password}`);
  }
}

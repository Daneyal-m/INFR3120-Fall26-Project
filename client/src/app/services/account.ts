import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class Account {
  private url = environment.apiUrl + '/auth';

  constructor(private http: HttpClient) {}

  register(name: string, email: string, password: string) {
    return this.http.post<{ message: string }>(`${this.url}/register`, { name, email, password });
  }

  login(email: string, password: string) {
    return this.http.post<{ token: string; user: any }>(
      `${this.url}/login`,
      { email, password },
      { withCredentials: true }
    );
   }
}
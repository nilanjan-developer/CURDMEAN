import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { appConfig } from '../app.config';
import { AppConstants } from '../app.constants';  

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly appConfig = appConfig as any;
    private readonly AppConstants = AppConstants as any;
  private apiUrl = `${this.AppConstants.apiBaseUrl}${this.AppConstants.endpoints.users}`;

  constructor(private http: HttpClient) {}

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addUser(user: any): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }

  updateUser(id: number, user: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

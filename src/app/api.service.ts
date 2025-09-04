import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5000/api'; // Change to your backend URL

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : ''
      })
    };
  }

  // User APIs
  login(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, data);
  }

  getUsers(): Observable<any> {
    return this.http.get(`${this.baseUrl}/users`, this.getHeaders());
  }

  getUserByEmail(email: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/users/email/${email}`, this.getHeaders());
  }

  addUser(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/users`, data, this.getHeaders());
  }

  updateUser(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/users/${id}`, data, this.getHeaders());
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/users/${id}`, this.getHeaders());
  }

  // RoleType APIs
  getRoles(): Observable<any> {
    return this.http.get(`${this.baseUrl}/roles`, this.getHeaders());
  }

  addRole(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/roles`, data, this.getHeaders());
  }

  updateRole(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/roles/${id}`, data, this.getHeaders());
  }

  deleteRole(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/roles/${id}`, this.getHeaders());
  }

  // Status APIs
  getStatuses(): Observable<any> {
    return this.http.get(`${this.baseUrl}/statuses`, this.getHeaders());
  }

  addStatus(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/statuses`, data, this.getHeaders());
  }

  updateStatus(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/statuses/${id}`, data, this.getHeaders());
  }

  deleteStatus(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/statuses/${id}`, this.getHeaders());
  }
}

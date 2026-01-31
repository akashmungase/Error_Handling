import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class User {
  
  constructor(
    private http: HttpClient
  ) {}

  getUsers(): Observable<[]> {
    return this.http.get<[]>('/assets/users.json');
  }
}

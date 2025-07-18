import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, } from 'rxjs';
import { Login } from '../models/login.model';
import { User } from '../models/user.model';
import { UserStoreService } from '../heplers/user-store.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = "";

  private userRoleSubject = new BehaviorSubject<string | null>(null);
  userRole$ = this.userRoleSubject.asObservable();

  private userIdSubject = new BehaviorSubject<number | null>(null);
  userId$ = this.userIdSubject.asObservable();

  constructor(private http: HttpClient, private userStore: UserStoreService) { }

  register(user:User): Observable<any>{
    return this.http.post<any>(`${this.apiUrl}/register`,user);
  }

  login(credentials: Login):Observable<any>{
    return this.http.post<any>(`${this.apiUrl}/login`,credentials);
  }

  logout():void{
    localStorage.removeItem('token');
    this.userRoleSubject.next(null);
    this.userIdSubject.next(null);
    this.userStore.clearUser();
  }

  isAuthenticated():boolean{
    return !!localStorage.getItem('token');
  }

  getUserRole():string | null{
    return this.userRoleSubject.value;
  }


  getCurrentUserId():number | null{
    return this.userIdSubject.value;
  }


}

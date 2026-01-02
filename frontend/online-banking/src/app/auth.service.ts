
import { HttpClient } from '@angular/common/http';
import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

interface UserCredentials {
  username: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  
  private apiUrl = 'http://localhost:8080/api/auth/login';

   private isAuthenticatedSignal = signal<boolean>(false);
  isAuthenticated = this.isAuthenticatedSignal.asReadonly();
  constructor(public router: Router) { }

  login(credentials: any): Observable<any> {
    return this.http.post(this.apiUrl, credentials, { responseType: 'text' as 'json' })
      .pipe(
        tap((response: any) => {
          if (response === "Login successful") {
            this.isAuthenticatedSignal.set(true); // Update state
            this.router.navigate(['/home']); // Navigate
          }
        })
      );
  }

   signup(credentials: UserCredentials): Observable<any> {
    return this.http.post("http://localhost:8080/api/auth/signup", credentials, { responseType: 'text' as 'json' })
      .pipe(
        tap((response: any) => {
          if (response === "Signup successful") {
            this.isAuthenticatedSignal.set(true); 
            this.router.navigate(['/home']); 
          }
        })
      );
  }

  logout() {
    this.isAuthenticatedSignal.set(false);
    this.router.navigate(['/']);
  }
}
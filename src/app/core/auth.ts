import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(false);
  private userRole = new BehaviorSubject<string>('');

  constructor(private router: Router) { }

  login(role: string) {
    localStorage.setItem('userRole', role);
    this.loggedIn.next(true);
    this.userRole.next(role);
    if (role === 'Admin') {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/user']);
    }
  }

  logout() {
    localStorage.removeItem('userRole');
    this.loggedIn.next(false);
    this.userRole.next('');
    this.router.navigate(['/login']);
  }

  isLoggedIn() {
    return this.loggedIn.asObservable();
  }

  getUserRole() {
    return this.userRole.asObservable();
  }

  getRole() {
    return localStorage.getItem('userRole');
  }
}

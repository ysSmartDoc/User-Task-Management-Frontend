import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router, RouterModule } from '@angular/router';
import { CommonModule, AsyncPipe } from '@angular/common';
import { AuthService } from './core/auth';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, AsyncPipe, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  title = 'user-task-management';
  isLoggedIn: Observable<boolean>;
  userRole: Observable<string>;

  constructor(private authService: AuthService, private router: Router) {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.userRole = this.authService.getUserRole();
  }

  ngOnInit(): void {
    // Initialize login status from local storage on app load
    if (this.authService.getRole()) {
      this.authService.login(this.authService.getRole()!); // Re-login to update BehaviorSubjects
    }
  }

  logout(): void {
    this.authService.logout();
  }
}

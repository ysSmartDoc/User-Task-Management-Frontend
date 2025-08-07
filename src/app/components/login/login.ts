import { Component } from '@angular/core';
import { AuthService } from '../../core/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService) { }

  login() {
    if (this.email === 'john@example.com' && this.password === 'password') {
      this.authService.login('User');
    } else if (this.email === 'jane@example.com' && this.password === 'password') {
      this.authService.login('Admin');
    } else {
      this.errorMessage = 'Invalid credentials. Please try again.';
    }
  }
}

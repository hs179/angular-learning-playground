import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private userService =inject(UserService)

  // --- SIGNALS ---
  isLoading = signal(false);
  
  // SnackBar State
  snackMessage = signal('');
  isSnackVisible = signal(false);

  // --- FORM ---
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  // --- ACTION ---
  onSubmit() {
    // 1. Check if form is invalid BEFORE sending to server
    if (this.loginForm.invalid) {
      this.handleValidationErrors();
      return;
    }

    // 2. Proceed if valid
    this.isLoading.set(true);

    setTimeout(() => {
      const { email, password } = this.loginForm.value;

      if (email === 'admin@gmail.com' && password === '123456') {
        this.showSnackBar("✅ Login Successful! Redirecting...");
        // this.userService.isLoggedIn.set(true);
        
        // Wait a bit so user sees the success message
        setTimeout(() => this.router.navigate(['/watchlist']), 1000);
      } else {
        this.isLoading.set(false);
        this.showSnackBar("❌ Invalid Email or Password");
      }
    }, 1500);
  }

  // Helper to find WHICH field is wrong and show that message
  handleValidationErrors() {
    const emailControl = this.loginForm.get('email');
    const passControl = this.loginForm.get('password');

    if (emailControl?.hasError('required')) {
      this.showSnackBar("Email is required");
    } else if (emailControl?.hasError('email')) {
      this.showSnackBar("Please enter a valid email address");
    } else if (passControl?.hasError('required')) {
      this.showSnackBar("Password is required");
    } else if (passControl?.hasError('minlength')) {
      this.showSnackBar("Password must be at least 6 chars");
    }
  }

  // Logic to show/hide the snackbar
  showSnackBar(message: string) {
    this.snackMessage.set(message);
    this.isSnackVisible.set(true);

    // Hide automatically after 3 seconds
    setTimeout(() => {
      this.isSnackVisible.set(false);
    }, 3000);
  }
}

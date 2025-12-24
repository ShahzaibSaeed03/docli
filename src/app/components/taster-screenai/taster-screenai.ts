import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-taster-screenai',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './taster-screenai.html',
  styleUrl: './taster-screenai.css',
})
export class TasterScreenai {
  loginForm: FormGroup;
  isSubmitting = false;
  showPassword = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      identifier: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false],
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const payload = this.loginForm.value;
    this.router.navigate(['/patient-list']);

  }

  onForgotPassword(): void {
    // TODO: navigate to forgot password page or open modal
    alert('Forgot Password clicked (demo)');
  }

  onSignUp(): void {
    // TODO: navigate to signup route
    alert('Sign up clicked (demo)');
  }
}

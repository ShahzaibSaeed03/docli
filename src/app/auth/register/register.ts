import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { LoaderService } from '../../shared/components/service/loader.service';
import { PopupService } from '../../shared/components/service/popup.service';

interface AuthResponse {
  status: boolean;
  message: string;
  data?: {
    access_token?: string;
    refresh_token?: string;
    token_type?: string;
    expires_in?: number;
  };
}


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  form: FormGroup;
  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private loader:LoaderService,
      private popup: PopupService   

  ) {
    this.form = this.fb.group(
      {
        fullName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required],
      },
    );
  }



  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

signUp() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const payload = {
    email: this.form.value.email,
    password: this.form.value.password,
    full_name: this.form.value.fullName,
  };

  this.loader.show();

  this.authService.register(payload).subscribe({
    next: (res) => {
      this.loader.hide();

      // ✅ API returned 200 but status = false
      if (!res.status) {
        this.popup.error(res.message || 'Registration failed');
        return;
      }

      // ✅ SUCCESS
      this.popup.confirm({
        message: 'Account created successfully!',
        confirmText: 'Go to Login',
        onConfirm: () => {
          this.router.navigate(['/login']);
        },
        type: 'error'
      });
    },

    error: (err) => {
      this.loader.hide();

      // ✅ HTTP error (4xx / 5xx)
      this.popup.error(
        err?.error?.message || 'Something went wrong. Please try again.'
      );
    },
  });
}
  
}

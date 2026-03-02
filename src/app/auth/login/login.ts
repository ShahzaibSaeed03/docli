import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { LoaderService } from '../../shared/components/service/loader.service';
import { PopupService } from '../../shared/components/service/popup.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  form: FormGroup;
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private loader: LoaderService,
    private popup: PopupService
  ) {
    this.form = this.fb.group({
      emailOrMobile: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  signIn() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      email: this.form.value.emailOrMobile,
      password: this.form.value.password,
    };

    this.loader.show();

    this.authService.login(payload).subscribe({
      next: (res: any) => {
        this.loader.hide();

        if (res?.status) {
          localStorage.setItem('access_token', res.data.access_token);
          localStorage.setItem('refresh_token', res.data.refresh_token);
          this.router.navigateByUrl('/dashboard/patient-list');
        } else {
          // ✅ 200 but error
          this.popup.error(res.message || 'Login failed');
        }
      },
      error: () => {
        this.loader.hide();
        // ✅ API / network error
        this.popup.error('Invalid email or password');
      },
    });
  }
}


import { CommonModule } from '@angular/common';
import {
  Component,
  signal,
  WritableSignal,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';

import { Router } from '@angular/router';

import { PassportService } from '../../services/passport-service';

import {
  
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { PasswordValidator } from '../../_helpers/password.validator';
import { PasswordMatchValidator } from '../../_helpers/password-match.validator';

type ErrorField =
  | 'username'
  | 'password'
  | 'confirm_password'
  | 'display_name';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {

  private _router = inject(Router);
  private _passportService = inject(PassportService);

  errorFromServer = ''; 

  mode: 'login' | 'register' = 'login';
  form: FormGroup;

  errorMessage: Record<ErrorField, WritableSignal<string>> = {
    username: signal(''),
    password: signal(''),
    confirm_password: signal(''),
    display_name: signal(''),
  };

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      username: ['', [
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(16),
      ]],
      password: ['', [
        Validators.required,
        PasswordValidator(8, 16),
      ]],
    });
  }

  // ================= Toggle Mode =================
  toggleMode(): void {
    this.mode = this.mode === 'login' ? 'register' : 'login';
    this.updateForm();

    // ✅ reset error ทุก field (สำคัญ)
    Object.values(this.errorMessage).forEach(e => e.set(''));
  }

  // ================= Update Form =================
  private updateForm(): void {

    if (this.mode === 'login') {

      this.form.removeControl('confirm_password');
      this.form.removeControl('display_name');

      this.form.clearValidators();
    }

    if (this.mode === 'register') {

      if (!this.form.contains('display_name')) {
        this.form.addControl(
          'display_name',
          this.fb.control('', Validators.required)
        );
      }

      if (!this.form.contains('confirm_password')) {
        this.form.addControl(
          'confirm_password',
          this.fb.control('', Validators.required)
        );
      }

      this.form.setValidators(
        PasswordMatchValidator('password', 'confirm_password')
      );
    }

    this.form.updateValueAndValidity();
  }

  // ================= Error Message =================
  updateErrorMessage(ctrlName: ErrorField): void {
    const control = this.form.get(ctrlName);
    if (!control) return;

    switch (ctrlName) {

      case 'username':
        if (control.hasError('required')) {
          this.errorMessage.username.set('required');
        }
        else if (control.hasError('minlength')) {
          this.errorMessage.username.set('must be at least 4 characters long');
        }
        else if (control.hasError('maxlength')) {
          this.errorMessage.username.set('must be 16 characters or fewer');
        }
        else {
          this.errorMessage.username.set('');
        }
        break;

      case 'password':
        if (control.hasError('required')) {
          this.errorMessage.password.set('required');
        }
        else if (control.hasError('invalidMinLength')) {
          this.errorMessage.password.set('must be at least 8 characters long');
        }
        else if (control.hasError('invalidMaxLength')) {
          this.errorMessage.password.set('must be 16 characters or fewer');
        }
        else if (control.hasError('invalidLowerCase')) {
          this.errorMessage.password.set('must contain lowercase letter');
        }
        else if (control.hasError('invalidUpperCase')) {
          this.errorMessage.password.set('must contain uppercase letter');
        }
        else if (control.hasError('invalidNumeric')) {
          this.errorMessage.password.set('must contain number');
        }
        else if (control.hasError('invalidSpecialChar')) {
          this.errorMessage.password.set('must contain special character');
        }
        else {
          this.errorMessage.password.set('');
        }
        break;

      // ✅ แก้ตรงนี้สำคัญที่สุด
      case 'confirm_password':
        if (control.hasError('required')) {
          this.errorMessage.confirm_password.set('required');
        }
        else if (
          this.form.hasError('passwordMismatch') &&
          control.touched
        ) {
          this.errorMessage.confirm_password.set('do not match password');
        }
        else {
          this.errorMessage.confirm_password.set('');
        }
        break;

      case 'display_name':
        if (control.hasError('required')) {
          this.errorMessage.display_name.set('required');
        }
        else {
          this.errorMessage.display_name.set('');
        }
        break;
    }
  }

  // ================= Submit =================
  async onSubmit(): Promise<void> {
  if (this.form.invalid) return;

  this.errorFromServer = '';

  if (this.mode === 'login') {
    this.errorFromServer = await this._passportService.get(
      this.form.getRawValue()
    );

    if (this.errorFromServer === '') {
      this._router.navigate(['/']);
    }
  }
}

}



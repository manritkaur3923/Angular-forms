import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login-with-form-group',
  imports: [ReactiveFormsModule],
  templateUrl: './login-with-form-group.html',
  styleUrl: './login-with-form-group.css',
})
export class LoginWithFormGroup {
  loginForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.maxLength(15)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(5)]),
  });

  get name() {
    return this.loginForm.get('name');
  }
  get email() {
    return this.loginForm.get('email');
  }
  get password() {
    return this.loginForm.get('password');
  }
  handleLogin() {
    console.log(this.loginForm.value);
    this.loginForm.reset()
  }
}

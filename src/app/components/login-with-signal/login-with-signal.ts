import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { form } from '@angular/forms/signals';

@Component({
  selector: 'app-login-with-signal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login-with-signal.html',
  styleUrl: './login-with-signal.css',
})
export class LoginWithSignal {
  loginModal = signal({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModal);

  login() {
    console.log(this.loginForm.email().value());
    console.log(this.loginForm.password().value());
  }

  reset() {
    this.loginForm.email().value.set('');
    this.loginForm.password().value.set('');
  }
}

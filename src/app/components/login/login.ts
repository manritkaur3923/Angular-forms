import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = new FormControl('');
  password = new FormControl('');

  login() {
    console.log(this.email.value, this.password.value);
  }
  reset() {
    this.email.setValue('');
    this.password.setValue('');
  }
}

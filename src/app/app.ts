import { Component, signal } from '@angular/core';
import { Login } from './components/login/login';
import { LoginWithFormGroup } from './components/login-with-form-group/login-with-form-group';
import { LoginWithSignal } from './components/login-with-signal/login-with-signal';
import { TemplateForms } from './components/template-forms/template-forms';

@Component({
  selector: 'app-root',
  imports: [Login, LoginWithFormGroup, LoginWithSignal, TemplateForms],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}

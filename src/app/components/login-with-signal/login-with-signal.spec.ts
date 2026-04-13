import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginWithSignal } from './login-with-signal';

describe('LoginWithSignal', () => {
  let component: LoginWithSignal;
  let fixture: ComponentFixture<LoginWithSignal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginWithSignal],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginWithSignal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

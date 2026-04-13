import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginWithFormGroup } from './login-with-form-group';

describe('LoginWithFormGroup', () => {
  let component: LoginWithFormGroup;
  let fixture: ComponentFixture<LoginWithFormGroup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginWithFormGroup],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginWithFormGroup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

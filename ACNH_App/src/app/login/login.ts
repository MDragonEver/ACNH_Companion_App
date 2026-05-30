import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    RouterLink
],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  authService = inject(AuthService);
  router = inject(Router);
  
  formData = new FormGroup({
    email: new FormControl('',
      {
        nonNullable: true,
        validators : [Validators.required, Validators.minLength(3)]
      }),
    password: new FormControl('',
      {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(8)]
      }
    )
  });
  
  submit() {
    if (this.formData.invalid) return;
    const { email, password } = this.formData.getRawValue();
    this.login(email, password);
  }
  
  login(email: string, password: string) {
    this.authService.login(email, password).subscribe({
      next: () => {
        void this.router.navigate(['list']);
      },
      error: () => {
        console.log("error try again");
      }
    }
    );
  }
}

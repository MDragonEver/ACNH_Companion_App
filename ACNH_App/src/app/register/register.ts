import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register implements OnInit {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private readonly builder = inject(FormBuilder);

  formData!: FormGroup;

  ngOnInit(): void {
    this.formData = this.builder.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  onRegister() {
    if (this.formData.invalid) return;

    const { username, email, password } = this.formData.getRawValue();

    this.authService.register(username, email, password).subscribe({
      next: () => {
        this.formData.reset();
        void this.router.navigate(['list']);
      },
      error: (err) => {
        console.error('Inscription échouée', err);
      },
    });
  }
}

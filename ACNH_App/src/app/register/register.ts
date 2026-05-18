import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { userService } from '../services/user';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register implements OnInit {

  formData!: FormGroup;

  constructor(private router: Router,
    private userService: userService,
    private builder: FormBuilder          
  ) {}
  
  ngOnInit(): void {
    this.formData = this.builder.group({
      username: [''],
      email: [''],
      password: ['']
    })
  }

  onRegister() {

    if (this.formData.invalid) return console.log("invalid data");

    this.userService.createUser(this.formData.value).subscribe({
      next: (response) => {
        console.log("user added", response);
        this.formData.reset();
      },
      error: (err) => {
        console.log(err);
      }
    });

    this.router.navigateByUrl("");
  }
}

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { userService } from '../services/user';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit{

  formData!: FormGroup;

  constructor(private router: Router,
    private builder: FormBuilder,
  private userService: userService) { }

  ngOnInit() {
      this.formData = this.builder.group({
      email: [''],
      password: ['']
    })
    }

  onLogin() {
    const { email, password } = this.formData.value;

    console.log(email, ' ', password)

    this.userService.login(email!, password!).subscribe({
    next: (user) => {

      if (user.length === 0) {
        alert('Utilisateur introuvable ou mauvais mot de passe');
        return;
      }

      alert(`Utilisateur connecté : ${user[0].username}`);

      this.formData.reset();
      this.router.navigateByUrl('/list');
    },

    error: (err) => {
      console.error('Erreur serveur : ', err);
    }
  });  

  }
}

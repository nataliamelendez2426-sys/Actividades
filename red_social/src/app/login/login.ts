import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email = '';
  password = '';
  emailError = '';
  passwordError = '';
  error = '';

  constructor(private router: Router) {}

  onSubmit(form: NgForm) {
    this.emailError = '';
    this.passwordError = '';
    this.error = '';

    if (!this.email.trim()) {
      this.emailError = 'El campo Email es obligatorio.';
    }

    if (!this.password.trim()) {
      this.passwordError = 'El campo Password es obligatorio.';
    }

    if (this.emailError || this.passwordError) return;

    if (this.password.length <= 8) {
      this.passwordError = 'La contraseña debe tener más de 8 caracteres.';
      return;
    }

    if (!/[A-Z]/.test(this.password)) {
      this.passwordError = 'La contraseña debe contener al menos una letra mayúscula.';
      return;
    }

    if (this.contieneNumerosConsecutivos(this.password)) {
      this.passwordError = 'La contraseña no puede contener números consecutivos.';
      return;
    }

 
    this.iniciarSesion();
  }

  contieneNumerosConsecutivos(password: string): boolean {
    for (let i = 0; i < password.length - 1; i++) {
      const current = parseInt(password[i]);
      const next = parseInt(password[i + 1]);
      if (!isNaN(current) && !isNaN(next) && next === current + 1) {
        return true;
      }
    }
    return false;
  }

iniciarSesion() {
  if (this.email === 'natalia@gmail.com' && this.password === 'Natalia2426') {
    const token = Math.random().toString(36).substring(2, 7);
    localStorage.setItem('token', token);
    localStorage.setItem('token_expira', (Date.now() + 60000).toString());
    this.router.navigate(['/dashboard']);
  } else {
    this.error = 'Usuario o contraseña incorrectos';
  }
}
}

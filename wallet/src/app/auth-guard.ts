import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})


export class authGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token');
    const expiracion = localStorage.getItem('expiracionToken');

    if (!token || !expiracion) {
      this.router.navigate(['/login']);
      return false;
    }

    const ahora = Date.now();
    if (ahora > parseInt(expiracion)) {
      this.cerrarSesion();
      return false;
    }

    return true;
  }

  private cerrarSesion() {
    localStorage.removeItem('token');
    localStorage.removeItem('expiracionToken');
    this.router.navigate(['/login']);
  }
}

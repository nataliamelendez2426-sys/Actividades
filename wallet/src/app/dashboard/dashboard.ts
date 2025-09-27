import { Component,OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { Gastos } from './gastos/gastos';
import { Balance } from './balance/balance';
import { Ingresos } from './ingresos/ingresos';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [Gastos,Balance,Ingresos,CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  vista: string = 'home';

  cambioVista(nuevavista: string) {
    this.vista = nuevavista;
  }
  private temporizador: any;
  private limiteInactividad = 360000;


  token: string | null = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.verificarSesion();

   
    setInterval(() => {
      this.verificarSesion();
    }, 1000);
  }

  verificarSesion() {
    const token = localStorage.getItem('token');
    const expira = localStorage.getItem('token_expira');

    if (!token || !expira) {
      this.router.navigate(['/login']);
      return;
    }

    if (Date.now() > parseInt(expira)) {
      alert('La sesión ha expirado, por favor inicia sesión de nuevo.');
      localStorage.clear();
      this.router.navigate(['/login']);
    } else {
      this.token = token;
    }
  }
}


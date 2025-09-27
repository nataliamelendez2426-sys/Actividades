import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Movimiento {
  cantidad: number;
  fecha: Date;
}

@Component({
  selector: 'app-ingresos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ingresos.html',
  styleUrls: ['./ingresos.css']
})
export class Ingresos {
  ingresos: Movimiento[] = [];
  nuevaCantidad: number | null = null;

  agregarIngreso() {
    if (this.nuevaCantidad && this.nuevaCantidad > 0) {
      this.ingresos.push({ cantidad: this.nuevaCantidad, fecha: new Date() });
      this.nuevaCantidad = null;
    } else {
      alert('Por favor, ingresa una cantidad válida mayor que 0');
    }
  }

  get totalIngresos(): number {
    return this.ingresos.reduce((total, i) => total + i.cantidad, 0);
  }
}

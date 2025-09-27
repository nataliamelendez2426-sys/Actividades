import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Movimiento {
  cantidad: number;
  fecha: Date;
}

@Component({
  selector: 'app-gastos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gastos.html',
  styleUrls: ['./gastos.css']
})
export class Gastos {
  gastos: Movimiento[] = [];
  nuevaCantidad: number | null = null;

  agregarGasto() {
    if (this.nuevaCantidad && this.nuevaCantidad > 0) {
      this.gastos.push({ cantidad: this.nuevaCantidad, fecha: new Date() });
      this.nuevaCantidad = null;
    } else {
      alert('Por favor, ingresa una cantidad válida mayor que 0');
    }
  }

  get totalGastos(): number {
    return this.gastos.reduce((total, g) => total + g.cantidad, 0);
  }
}

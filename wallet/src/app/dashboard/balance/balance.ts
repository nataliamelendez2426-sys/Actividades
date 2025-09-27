import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-balance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './balance.html',
  styleUrls: ['./balance.css']
})
export class Balance {
  @Input() totalIngresos: number = 0;
  @Input() totalGastos: number = 0;

  get balance(): number {
    return this.totalIngresos - this.totalGastos;
  }
}

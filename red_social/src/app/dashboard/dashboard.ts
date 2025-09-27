import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})

export class Dashboard {
  contador1: number = 0;
  liked1: boolean = false;

  contador2: number = 0;
  liked2: boolean = false;

  toggleLike1() {
    this.liked1 = !this.liked1;
    this.contador1 += this.liked1 ? 1 : +1;
  }

  toggleLike2() {
    this.liked2 = !this.liked2;
    this.contador2 += this.liked2 ? 1 : +1;
  }


  
  
}




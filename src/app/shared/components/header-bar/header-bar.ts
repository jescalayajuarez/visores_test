import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-header-bar',
  imports: [DatePipe],
  templateUrl: './header-bar.html',
  styleUrl: './header-bar.css',
})
export class HeaderBar {
  planta = input.required<string>();
  campania = input.required<string>();
  actualizadoA = input.required<string>();
  horaActual = signal(new Date());
  private destroyRef = inject(DestroyRef);

  constructor() {
    //setInterval(() => this.horaActual.set(new Date()), 1000);
    /* setInterval(() => {
      this.horaActual.set(new Date());
      console.log('tick del header');
    }, 1000);*/

    const id = setInterval(() => this.horaActual.set(new Date()), 1000);
    this.destroyRef.onDestroy(() => clearInterval(id));
  }
}

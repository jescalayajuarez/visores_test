import { DecimalPipe } from '@angular/common';
import { Component, input, Pipe } from '@angular/core';

@Component({
  selector: 'app-kpi-card',
  imports: [DecimalPipe],
  templateUrl: './kpi-card.html',
  styleUrl: './kpi-card.css',
})
export class KpiCard {
  titulo = input.required<string>();
  valor = input.required<number>();
  alerta = input(false);
}

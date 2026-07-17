import { Component } from '@angular/core';
import { ABASTECIMIENTO_MOCK } from './abastecimiento-limpieza.mock';
import { HeaderBar } from '../../../shared/components/header-bar/header-bar';
import { KpiCard } from '../../../shared/components/kpi-card/kpi-card';

@Component({
  selector: 'app-abastecimiento-limpieza',
  imports: [HeaderBar, KpiCard],
  templateUrl: './abastecimiento-limpieza.html',
  styleUrl: './abastecimiento-limpieza.css',
})
export class AbastecimientoLimpieza {
  data = ABASTECIMIENTO_MOCK;
}

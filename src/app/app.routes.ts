import { Routes } from '@angular/router';
import { AbastecimientoLimpieza } from './features/visores/abastecimiento-limpieza/abastecimiento-limpieza';
import { Home } from './features/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'visores/abastecimiento-limpieza',
    component: AbastecimientoLimpieza,
  },
  { path: '**', redirectTo: '' },
];

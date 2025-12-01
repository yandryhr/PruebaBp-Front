import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Clientes } from './pages/clientes/clientes';
import { Cuentas } from './pages/cuentas/cuentas';
import { Movimientos } from './pages/movimientos/movimientos';
import { Reportes } from './pages/reportes/reportes';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'clientes', component: Clientes },
      { path: 'cuentas', component: Cuentas },
      { path: 'movimientos', component: Movimientos },
      { path: 'reportes', component: Reportes },
      { path: '', redirectTo: 'clientes', pathMatch: 'full' }
    ]
  }
];

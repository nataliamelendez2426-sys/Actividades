import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Gastos } from './dashboard/gastos/gastos';
import { Ingresos } from './dashboard/ingresos/ingresos';
import { Balance } from './dashboard/balance/balance';



export const routes: Routes = [
  {path : '', redirectTo: 'login', pathMatch: 'full'},
  {path : 'login',component:Login},
  {path : 'dashboard', component: Dashboard,
    children: [
      {path : 'gastos', component: Gastos},
      {path : 'ingresos', component: Ingresos},
      {path : 'balance', component: Balance},
      {path :'**', redirectTo: 'dashboard'}
    ]
  }
];

import { Routes } from '@angular/router';
import {authGuard} from './guards/auth-guard';
import {HomeComponent} from './components/home-component/home-component';
import {LoginComponent} from './components/login-component/login-component';
import {ReportesComponent} from './components/reportes/reportes-component/reportes-component';

export const routes: Routes = [
  {path: '', redirectTo: '/login', pathMatch: 'full'},
  {path: 'login', component: LoginComponent},
  {path: 'home', component: HomeComponent, canActivate: [authGuard]},
  {path: 'reportes', component: ReportesComponent, canActivate: [authGuard], data: { roles: ['ROLE_POLI'] }},
  {path: '**', redirectTo: '/login'},
];

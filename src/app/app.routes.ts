import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Customer } from './customer/customer';
import { Admin } from './admin/admin';
import { authGuard, roleGuard } from './auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { 
    path: 'customer', 
    component: Customer,
    canActivate: [authGuard, roleGuard('customer')]
  },
  { 
    path: 'admin', 
    component: Admin,
    canActivate: [authGuard, roleGuard('admin')]
  },
  { path: '**', redirectTo: '/login' }
];

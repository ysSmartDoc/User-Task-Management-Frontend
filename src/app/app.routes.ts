import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { AuthGuard } from './core/auth-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'admin', loadChildren: () => import('./components/admin-dashboard/admin-dashboard.routes').then(m => m.ADMIN_DASHBOARD_ROUTES), canActivate: [AuthGuard], data: { role: 'Admin' } },
  { path: 'user', loadChildren: () => import('./components/user-dashboard/user-dashboard.routes').then(m => m.USER_DASHBOARD_ROUTES), canActivate: [AuthGuard], data: { role: 'User' } },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];

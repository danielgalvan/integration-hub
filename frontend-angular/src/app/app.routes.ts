import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { adminGuard } from './core/auth/admin.guard';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Login | Integration Hub',
    loadComponent: () => import('./features/login/pages/login.component').then(module => module.LoginComponent),
  },
  {
    path: 'setup',
    title: 'Configuração inicial | Integration Hub',
    loadComponent: () => import('./features/login/pages/setup.component').then(module => module.SetupComponent),
  },
  {
    path: 'change-password',
    title: 'Alterar senha | Integration Hub',
    loadComponent: () => import('./features/login/pages/change-password.component').then(module => module.ChangePasswordComponent),
    canActivate: [authGuard],
  },
  {
    path: 'integrations',
    title: 'Integrações | Integration Hub',
    loadComponent: () => import('./features/integrations/pages/integrations.component').then(module => module.IntegrationsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'integrations/:integrationId/endpoints',
    title: 'Endpoints | Integration Hub',
    loadComponent: () => import('./features/endpoints/pages/endpoints.component').then(module => module.EndpointsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'executions',
    title: 'Histórico de execuções | Integration Hub',
    loadComponent: () => import('./features/executions/pages/executions.component').then(module => module.ExecutionsComponent),
    canActivate: [adminGuard],
  },
  {
    path: 'users',
    title: 'Usuários | Integration Hub',
    loadComponent: () => import('./features/users/pages/users.component').then(module => module.UsersComponent),
    canActivate: [adminGuard],
  },
  { path: '', pathMatch: 'full', redirectTo: 'integrations' },
  { path: '**', redirectTo: 'integrations' },
];

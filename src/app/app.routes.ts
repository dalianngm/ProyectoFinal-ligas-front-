import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './core/auth.guard';

export const routes: Routes = [

  // LOGIN SIEMPRE PRIMERO
  { path: 'login', component: LoginComponent },

  // ESTADÍSTICAS
  {
    path: 'estadisticas',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./estadisticas/estadisticas.component')
        .then(m => m.EstadisticasComponent)
  },

  // LIGAS
  {
    path: 'ligas',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./ligas/ligas-list/ligas-list.component')
        .then(m => m.LigasListComponent)
  },

  // EQUIPOS
  {
    path: 'equipos',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./equipos/equipos-list/equipos-list.component')
        .then(m => m.EquiposListComponent)
  },

  // JUGADORES
  {
    path: 'jugadores',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./jugadores/jugadores-list/jugadores-list.component')
        .then(m => m.JugadoresListComponent)
  },

  // ENTRENADORES
  {
    path: 'entrenadores',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./entrenadores/entrenadores-list/entrenadores-list.component')
        .then(m => m.EntrenadoresListComponent)
  },

  // COMPETENCIAS
  {
    path: 'competencias',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./competencias/competencias-list/competencias-list.component')
        .then(m => m.CompetenciasListComponent)
  },

  // REDIRECCIONES
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];




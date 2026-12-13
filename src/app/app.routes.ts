import { Routes } from '@angular/router';
import { roleGuard } from './core/role.guard';

// Vse strani se naložijo lenobno (lazy loading): koda strani se prenese šele, ko jo uporabnik odpre.
export const routes: Routes = [
  {
    path: '',
    title: 'KartLiga – amaterska karting liga',
    loadComponent: () => import('./pages/home/home-page').then((m) => m.HomePage),
  },
  {
    path: 'prvenstvo',
    title: 'Prvenstvo · KartLiga',
    loadComponent: () => import('./pages/standings/standings-page').then((m) => m.StandingsPage),
  },
  {
    path: 'dirke',
    title: 'Dirke · KartLiga',
    loadComponent: () => import('./pages/races/races-page').then((m) => m.RacesPage),
  },
  {
    path: 'dirke/:id',
    title: 'Dirka · KartLiga',
    loadComponent: () => import('./pages/race-detail/race-detail-page').then((m) => m.RaceDetailPage),
  },
  {
    path: 'vozniki',
    title: 'Vozniki · KartLiga',
    loadComponent: () => import('./pages/drivers/drivers-page').then((m) => m.DriversPage),
  },
  {
    path: 'vozniki/:id',
    title: 'Profil voznika · KartLiga',
    loadComponent: () => import('./pages/driver-profile/driver-profile-page').then((m) => m.DriverProfilePage),
  },
  {
    path: 'prijava',
    title: 'Prijava · KartLiga',
    loadComponent: () => import('./pages/login/login-page').then((m) => m.LoginPage),
  },
  {
    path: 'registracija',
    title: 'Registracija · KartLiga',
    loadComponent: () => import('./pages/register/register-page').then((m) => m.RegisterPage),
  },
  {
    path: 'sodnik/dirke/:id',
    title: 'Vnos rezultatov · KartLiga',
    canActivate: [roleGuard(['sodnik', 'admin'])],
    loadComponent: () => import('./pages/results-editor/results-editor-page').then((m) => m.ResultsEditorPage),
  },
  {
    path: 'admin',
    title: 'Administracija · KartLiga',
    canActivate: [roleGuard(['admin'])],
    loadComponent: () => import('./pages/admin/admin-page').then((m) => m.AdminPage),
  },
  {
    path: 'o-ligi',
    title: 'O ligi · KartLiga',
    loadComponent: () => import('./pages/about/about-page').then((m) => m.AboutPage),
  },
  {
    path: '**',
    title: 'Stran ne obstaja · KartLiga',
    loadComponent: () => import('./pages/not-found/not-found-page').then((m) => m.NotFoundPage),
  },
];

import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { FormAtleta } from './components/form-atleta/form-atleta';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'cadastro-atleta',
    component: FormAtleta,
  },
];

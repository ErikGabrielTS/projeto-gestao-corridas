import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { FormAtleta } from './components/form-atleta/form-atleta';
import { FormCorrida } from './components/form-corrida/form-corrida';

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
  {
    path: 'cadastro-corrida',
    component: FormCorrida,
  },
];

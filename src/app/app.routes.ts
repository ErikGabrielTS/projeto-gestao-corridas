import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { FormAtleta } from './components/form-atleta/form-atleta';
import { FormCorrida } from './components/form-corrida/form-corrida';
import { ListaAtletas } from './components/lista-atletas/lista-atletas';
import { ListaCorridas } from './components/lista-corridas/lista-corridas';
import { FormInscricao } from './components/form-inscricao/form-inscricao';
import { InscricaoCorridas } from './components/inscricao-corridas/inscricao-corridas';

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
  {
    path: 'atletas',
    component: ListaAtletas,
  },
  {
    path: 'edita-atleta/:id',
    component: FormAtleta,
  },
  {
    path: 'corridas',
    component: ListaCorridas,
  },
  {
    path: 'edita-corrida/:id',
    component: FormCorrida,
  },
  {
    path: 'inscricao',
    component: InscricaoCorridas,
  },

  {
    path: 'inscricao/:id',
    component: FormInscricao,
  },
];

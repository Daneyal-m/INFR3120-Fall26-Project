import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Submit } from './components/submit/submit';
import { Edit } from './components/edit/edit';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'submit', component: Submit },
  { path: 'edit/:id', component: Edit }
];
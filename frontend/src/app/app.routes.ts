import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Submit } from './components/submit/submit';
import { Edit } from './components/edit/edit';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'submit', component: Submit }, // <-- This handles the button
  { path: 'edit/:id', component: Edit }
];
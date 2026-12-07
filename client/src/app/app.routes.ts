//import page comonents
import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { Home } from './components/home/home';
import { Submit } from './components/submit/submit';
import { Edit } from './components/edit/edit';

//define ULR path
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'submit', component: Submit },
  { path: 'edit/:id', component: Edit },
  { path: 'register', component: Register },
  { path: 'login', component: Login }
];
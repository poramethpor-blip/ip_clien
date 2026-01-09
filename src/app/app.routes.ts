import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { Login } from './pages/login/login';
import { ProfileComponent } from './pages/profile/profile';
import { NotFoundComponent } from './pages/not-found/not-found';
import { ServerErrorComponent } from './pages/server-error/server-error';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'login', component: Login },
  { path: 'profile', component: ProfileComponent },
  { path: '500', component: ServerErrorComponent },

  { path: '**', component: NotFoundComponent },
];

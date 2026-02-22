import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { loginGuard } from './guards/login-guard';


export const routes: Routes = [
      {path: '', loadComponent: () => import('./components/login/login').then(m => m.Login), canActivate: [loginGuard]},
      {path: 'movies', loadComponent: () => import('./components/movie-list/movie-list').then(m => m.MovieList), canActivate: [authGuard]},
      {path: 'movies/:id', loadComponent: () => import('./components/movie-detail/movie-detail').then(m => m.MovieDetail), canActivate: [authGuard]},
      {path: 'favorites', loadComponent: () => import('./components/favorite/favorite').then(m => m.Favorite), canActivate: [authGuard]},
      {path: 'movie/new', loadComponent: () => import('./components/new-movie/new-movie').then(m => m.NewMovie), canActivate: [authGuard]},
      {path: '**', loadComponent: () => import('./components/not-found/not-found').then(m => m.NotFound)},
];

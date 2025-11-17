import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'recipe-list',
    pathMatch: 'full',
  },
  {
    path: 'recipe-list',
    loadComponent: () => import('./views/recipe-list/recipe-list.page').then( m => m.RecipeListPage)
  },
];

import {Routes} from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'recipe-list',
        pathMatch: 'full',
    },
    {
        path: 'recipe-list',
        loadComponent: () => import('./views/recipe-list/recipe-list.page').then(m => m.RecipeListPage)
    },
    {
        path: 'recipe-details/:name',
        loadComponent: () => import('./views/recipe-details/recipe-details.page').then(m => m.RecipeDetailsPage)
    },
    {
        path: 'recipe-edit/:name',
        loadComponent: () => import('./views/recipe-edit/recipe-edit.page').then(m => m.RecipeEditPage)
    },
];

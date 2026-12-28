import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: 'categories', loadComponent: () => import('./category/category-list/category-list.page').then(m => m.CategoryListPage)},
    { path: '', redirectTo: '/games', pathMatch: 'full'},
    { path: 'authors', loadComponent: () => import('./author/author-list/author-list.page').then(m => m.AuthorListPage)},
    { path: 'customers', loadComponent: () => import('./customer/customer-list/customer-list.page').then(m => m.CustomerListPage)},
    { path: 'games', loadComponent: () => import('./game/game-list/game-list.page').then(m => m.GameList)},
    { path: 'loans', loadComponent: () => import('./loan/loan-list/loan-list').then(m => m.LoanList)}
];


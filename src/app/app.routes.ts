import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'collections',
    loadComponent: () =>
      import('./pages/collections/collections-page.component').then((m) => m.CollectionsPageComponent),
  },
  {
    path: 'catalog',
    loadComponent: () =>
      import('./pages/catalog/catalog-page.component').then((m) => m.CatalogPageComponent),
  },
  {
    path: 'brand',
    loadComponent: () =>
      import('./pages/brand/brand-page.component').then((m) => m.BrandPageComponent),
  },
  {
    path: 'contacts',
    loadComponent: () =>
      import('./pages/contacts/contacts-page.component').then((m) => m.ContactsPageComponent),
  },
  { path: '**', redirectTo: '' },
];
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'catalog',
    loadChildren: () =>
      import('./pages/catalog/catalog.routes').then((m) => m.CATALOG_ROUTES),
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

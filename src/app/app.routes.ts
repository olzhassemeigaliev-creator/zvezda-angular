import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./landing/landing-page.component').then((m) => m.LandingPageComponent),
  },
  {
    path: 'collections',
    loadComponent: () =>
      import('./pages/collections/collections-page.component').then(
        (m) => m.CollectionsPageComponent
      ),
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
      import('./pages/contacts/contacts-page.component').then(
        (m) => m.ContactsPageComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
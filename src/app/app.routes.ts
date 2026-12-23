import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home-page.component';
import { BrandPageComponent } from './pages/brand/brand-page.component';
import { ContactsPageComponent } from './pages/contacts/contacts-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent, pathMatch: 'full' },
  { path: 'brand', component: BrandPageComponent },
  {
    path: 'catalog',
    loadChildren: () =>
      import('./pages/catalog/catalog.routes').then((m) => m.CATALOG_ROUTES),
  },
  { path: 'contacts', component: ContactsPageComponent },
  { path: '**', redirectTo: '' },
];
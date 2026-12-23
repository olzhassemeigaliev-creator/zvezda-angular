import { Routes } from '@angular/router';
import { CatalogPageComponent } from './catalog-page.component';
import { LinesTabComponent } from './tabs/lines-tab.component';
import { FlaconsTabComponent } from './tabs/flacons-tab.component';
import { FlaconDetailPageComponent } from './flacon-detail/flacon-detail-page.component';

export const CATALOG_ROUTES: Routes = [
  {
    path: '',
    component: CatalogPageComponent,
    children: [
      { path: '', redirectTo: 'flacons', pathMatch: 'full' },
      { path: 'lines', component: LinesTabComponent },
      { path: 'flacons', component: FlaconsTabComponent },
      { path: 'flacon/:id', component: FlaconDetailPageComponent },
      { path: ':id', component: FlaconDetailPageComponent },
    ],
  },
];
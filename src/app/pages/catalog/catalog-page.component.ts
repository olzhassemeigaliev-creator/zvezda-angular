import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <section class="zvezda-section">
      <header class="zvezda-section__head">
        <h2>Каталог ZVEZDA</h2>
        <nav class="zvezda-filters">
          <a routerLink="lines" routerLinkActive="active">Коллекции</a>
          <a routerLink="flacons" routerLinkActive="active">Флаконы</a>
        </nav>
      </header>
      <router-outlet />
    </section>
  `,
})
export class CatalogPageComponent {}
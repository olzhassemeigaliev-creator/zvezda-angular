import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ZvezdaStoreService } from '../../../services/zvezda-store.service';

@Component({
  selector: 'app-lines-tab',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="lines-grid">
      @for (line of store.lines(); track line.id) {
        <article class="line-card">
          <span class="line-card__num">#0{{ line.order }}</span>
          <h3>{{ line.title }}</h3>
          <p>{{ line.visualIdea }}</p>
          <p class="line-card__meaning">{{ line.scentMeaning }}</p>
          <a
            class="zvezda-rect-btn"
            routerLink="/catalog/flacons"
            (click)="store.setLine(line.id)"
          >
            Открыть линию
          </a>
        </article>
      }
    </div>
  `,
  styles: [`
    .lines-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    .line-card {
      border: 1.5px solid #d4af37;
      padding: 24px;
      background: #ffffff;
    }
    .line-card__num {
      font-size: 12px;
      letter-spacing: 0.14em;
      color: #5c3d02;
      font-weight: 600;
    }
    .line-card h3 {
      margin: 8px 0 10px;
      font-size: 22px;
    }
    .line-card__meaning {
      opacity: 0.85;
      margin-bottom: 18px;
    }
    .line-card a {
      display: inline-block;
      text-decoration: none;
      padding: 10px 16px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
  `],
})
export class LinesTabComponent {
  readonly store = inject(ZvezdaStoreService);
}
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { INITIAL_FLACONS } from '../../../data/zvezda-catalog.data';

@Component({
  selector: 'app-flacon-detail-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="zvezda-product-detail">
      <div class="zvezda-product-detail__top">
        <a class="zvezda-product-detail__back" routerLink="/catalog/flacons">‹ Назад в каталог</a>
      </div>
      @if (flacon(); as item) {
        <div class="zvezda-product-info">
          <h1 class="zvezda-product-info__title">{{ item.name }}</h1>
          <p>{{ item.motif }} — {{ item.scentProfile }}</p>
          <nav class="zvezda-plain-tabs">
            <button type="button" class="zvezda-plain-tabs__btn" (click)="tab.set('notes')">Ноты</button>
            <button type="button" class="zvezda-plain-tabs__btn" (click)="tab.set('ingredients')">Состав</button>
            <button type="button" class="zvezda-plain-tabs__btn" (click)="tab.set('shipping')">Доставка</button>
          </nav>
          @switch (tab()) {
            @case ('notes') { <p>Верх, сердце и база композиции {{ item.name }}.</p> }
            @case ('ingredients') { <p>Концентрация 20%+, базовый список компонентов.</p> }
            @case ('shipping') { <p>Условия доставки и возврата в течение 14 дней.</p> }
          }
        </div>
      } @else {
        <p>Флакон не найден.</p>
      }
    </section>
  `,
})
export class FlaconDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly tab = signal<'notes' | 'ingredients' | 'shipping'>('notes');
  readonly flacon = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    return INITIAL_FLACONS.find((f) => f.id === id) ?? null;
  });
}
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ZvezdaStoreService } from '../../services/zvezda-store.service';

type StoreLine = ReturnType<ZvezdaStoreService['lines']>[number];
type StoreFlacon = ReturnType<ZvezdaStoreService['flacons']>[number];

@Component({
  selector: 'app-collections-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './collections-page.component.html',
  styleUrl: './collections-page.component.css',
})
export class CollectionsPageComponent {
  readonly store = inject(ZvezdaStoreService);
  private readonly router = inject(Router);

  private readonly previewMap = signal<Record<string, number>>({});

  readonly visibleLines = computed(() => {
    const selected = this.store.selectedLineId();
    const all = this.store.lines();
    if (!selected || selected === 'all') {
      return all;
    }
    return all.filter((line) => line.id === selected);
  });

  getEditionTitle(line: StoreLine): string {
    return line.title;
  }

  getLineItems(lineId: string): StoreFlacon[] {
    const all = this.store.flacons();
    const matched = all.filter((item) => item.lineId === lineId);
    return matched.length > 0 ? matched : all;
  }

  getLineItemsCount(lineId: string): number {
    return this.getLineItems(lineId).length;
  }

  getLinePreviewIndex(lineId: string): number {
    const items = this.getLineItems(lineId);
    if (items.length === 0) return 0;
    const raw = this.previewMap()[lineId] ?? 0;
    return ((raw % items.length) + items.length) % items.length;
  }

  getLinePreviewItem(lineId: string): StoreFlacon | undefined {
    const items = this.getLineItems(lineId);
    if (items.length === 0) return undefined;
    return items[this.getLinePreviewIndex(lineId)];
  }

  prevLinePreview(lineId: string): void {
    const count = this.getLineItemsCount(lineId);
    if (count <= 1) return;
    const current = this.getLinePreviewIndex(lineId);
    this.previewMap.update((prev) => ({
      ...prev,
      [lineId]: (current - 1 + count) % count,
    }));
  }

  nextLinePreview(lineId: string): void {
    const count = this.getLineItemsCount(lineId);
    if (count <= 1) return;
    const current = this.getLinePreviewIndex(lineId);
    this.previewMap.update((prev) => ({
      ...prev,
      [lineId]: (current + 1) % count,
    }));
  }

  openLineInCatalog(lineId: string): void {
    this.store.setLine(lineId);
    void this.router.navigate(['/catalog/flacons']);
  }

  openFlaconDetail(flaconId: string): void {
    void this.router.navigate(['/catalog/flacon', flaconId]);
  }
}
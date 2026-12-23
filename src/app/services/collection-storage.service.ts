import { Injectable, computed, signal } from '@angular/core';

const STORAGE_KEY = 'zvezda_saved_flacon_ids_v1';

@Injectable({ providedIn: 'root' })
export class CollectionStorageService {
  private readonly savedIdsSignal = signal<string[]>(this.loadFromStorage());

  readonly savedIds = this.savedIdsSignal.asReadonly();
  readonly count = computed(() => this.savedIdsSignal().length);

  has(id: string): boolean {
    return this.savedIdsSignal().includes(id);
  }

  toggle(id: string): void {
    const current = this.savedIdsSignal();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];

    this.savedIdsSignal.set(next);
    this.saveToStorage(next);
  }

  clear(): void {
    this.savedIdsSignal.set([]);
    this.saveToStorage([]);
  }

  private loadFromStorage(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return ['moscow-hub'];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : ['moscow-hub'];
    } catch {
      return ['moscow-hub'];
    }
  }

  private saveToStorage(ids: string[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Игнорируем ошибку недоступного localStorage
    }
  }
}
import { Injectable, computed, inject, signal } from '@angular/core';
import { CollectionStorageService } from './collection-storage.service';

export interface ZvezdaLine {
  id: string;
  order: number;
  title: string;
  visualIdea: string;
  scentMeaning: string;
}

export interface ZvezdaFlacon {
  id: string;
  lineId: string;
  name: string;
  motif: string;
  scentProfile: string;
  notes: string;
  cityOrTheme: string;
  colorName: string;
  hexColor: string;
  image: string;
  priceUsd?: number;
  isMoscowHub?: boolean;
}

export interface CartItem extends ZvezdaFlacon {
  qty: number;
}

export interface AuthUser {
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class ZvezdaStoreService {
  private readonly storage = inject(CollectionStorageService);

  readonly defaultPriceUsd = 240;
  readonly giftThresholdUsd = 300;

  readonly lang = signal<'ru' | 'en'>('ru');
  readonly menuOpen = signal(false);
  readonly cartOpen = signal(false);
  readonly searchOpen = signal(false);
  readonly favoritesOpen = signal(false);
  readonly authOpen = signal(false);
  readonly authMode = signal<'login' | 'register'>('register');
  readonly searchQuery = signal('');
  readonly selectedLineId = signal<string>('all');
  readonly giftWrap = signal(false);
  readonly currentUser = signal<AuthUser | null>(null);
  readonly cartItems = signal<CartItem[]>([]);

  readonly lines = signal<ZvezdaLine[]>([
    {
      id: 'metropolises',
      order: 1,
      title: 'Москва и мегаполисы',
      visualIdea: 'Гжельская архитектура и золотой шпиль.',
      scentMeaning: 'Сухие смолы, тёплый янтарь и благородный кедр.',
    },
  ]);

  readonly flacons = signal<ZvezdaFlacon[]>([
    {
      id: 'pacific-ocean-man',
      lineId: 'metropolises',
      name: 'Pacific Ocean Man',
      motif: 'Океанский горизонт',
      scentProfile: 'Древесно-смолистый',
      notes: 'Морской мох, амбра, сандал',
      cityOrTheme: 'Москва',
      colorName: 'Глубокое золото',
      hexColor: '#b8891e',
      image: 'assets/Image/z5.jpeg',
      priceUsd: 260,
      isMoscowHub: true,
    },
  ]);

  readonly savedIds = this.storage.savedIds;
  readonly savedCount = this.storage.count;

  readonly favoriteItems = computed(() =>
    this.flacons().filter((f) => this.savedIds().includes(f.id))
  );

  readonly filteredFlacons = computed(() => {
    const lineId = this.selectedLineId();
    return lineId === 'all'
      ? this.flacons()
      : this.flacons().filter((f) => f.lineId === lineId);
  });

  readonly searchResults = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return [];
    return this.flacons().filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.scentProfile.toLowerCase().includes(q) ||
        f.notes.toLowerCase().includes(q)
    );
  });

  readonly cartCount = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.qty, 0)
  );

  readonly cartTotalUsd = computed(() =>
    this.cartItems().reduce(
      (sum, item) => sum + (item.priceUsd ?? this.defaultPriceUsd) * item.qty,
      0
    )
  );

  readonly giftRemainingUsd = computed(() =>
    Math.max(0, this.giftThresholdUsd * 2 - this.cartTotalUsd())
  );

  readonly giftProgressPercent = computed(() =>
    Math.min(100, Math.round((this.cartTotalUsd() / (this.giftThresholdUsd * 2)) * 100))
  );

  setLang(lang: 'ru' | 'en') {
    this.lang.set(lang);
  }

  toggleMenu() {
    this.menuOpen.update((v) => !v);
    if (this.menuOpen()) this.cartOpen.set(false);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  openCart() {
    this.cartOpen.set(true);
    this.menuOpen.set(false);
  }

  openSearch() {
    this.searchOpen.set(true);
    this.favoritesOpen.set(false);
    this.authOpen.set(false);
  }

  openFavorites() {
    this.favoritesOpen.set(true);
    this.searchOpen.set(false);
    this.authOpen.set(false);
  }

  openAuth(mode: 'login' | 'register') {
    this.authMode.set(mode);
    this.authOpen.set(true);
    this.searchOpen.set(false);
    this.favoritesOpen.set(false);
  }

  closeAuth() {
    this.authOpen.set(false);
  }

  setLine(id: string) {
    this.selectedLineId.set(id);
  }

  isSaved(id: string) {
    return this.storage.has(id);
  }

  toggleFlacon(id: string) {
    this.storage.toggle(id);
  }

  addToCart(flacon: ZvezdaFlacon) {
    this.cartItems.update((list) => {
      const idx = list.findIndex((i) => i.id === flacon.id);
      if (idx >= 0) {
        const copy = [...list];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...list, { ...flacon, qty: 1 }];
    });
    this.openCart();
  }

  changeCartQty(id: string, delta: number) {
    this.cartItems.update((list) =>
      list
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }

  removeCartItem(id: string) {
    this.cartItems.update((list) => list.filter((i) => i.id !== id));
  }
}
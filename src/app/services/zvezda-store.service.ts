import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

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
  private readonly router = inject(Router);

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
  readonly inspectedFlaconId = signal<string | null>(null);
  readonly detailImageIndex = signal(0);
  readonly detailSheetOpen = signal(false);
  readonly activeDetailTab = signal<'notes' | 'ingredients' | 'shipping'>('notes');
  readonly activePerkIndex = signal(0);
  readonly giftWrap = signal(false);

  readonly currentUser = signal<AuthUser | null>(null);
  readonly authName = signal('');
  readonly authEmail = signal('');
  readonly authPassword = signal('');
  readonly authNewsletter = signal(true);

  readonly routeOrder = ['/', '/collections', '/catalog', '/brand', '/contacts'] as const;

  readonly march = {
    trackTitle: 'Георгий Свиридов — Время, вперёд!',
    isPlaying: signal(false),
    hasError: signal(false),
    toggle: () => this.march.isPlaying.update((v) => !v),
  };

  readonly detailPerks = [
    { id: 0, ru: 'Фирменный колокольный ложемент ZVEZDA', en: 'Signature ZVEZDA bell presentation' },
    { id: 1, ru: 'Номерной флакон ручной отделки', en: 'Numbered hand-finished flacon' },
    { id: 2, ru: 'Сэмпл композиции в комплекте', en: 'Matching vial included' },
  ];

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

  readonly savedIds = signal<string[]>([]);
  readonly cartItems = signal<CartItem[]>([]);
  readonly bannerItemIndex = signal(0);

  private readonly linePreviewIndices = new Map<string, number>();
  private pointerStartX = 0;

  readonly storage = {
    count: () => this.savedIds().length,
  };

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

  readonly inspectedFlacon = computed(() => {
    const id = this.inspectedFlaconId();
    return id ? this.flacons().find((f) => f.id === id) ?? null : null;
  });

  readonly activeBannerLine = computed(() => {
    const selected = this.lines().find((l) => l.id === this.selectedLineId());
    return selected ?? this.lines()[0];
  });

  readonly bannerItems = computed(() => this.filteredFlacons());

  readonly currentBannerItem = computed(() => {
    const list = this.bannerItems();
    if (!list.length) return null;
    return list[this.bannerItemIndex() % list.length];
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

  navigate(path: string) {
    this.favoritesOpen.set(false);
    this.authOpen.set(false);
    this.closeMenu();
    void this.router.navigateByUrl(path);
  }

  prevPage() {
    const current = this.router.url.split('?')[0];
    const idx = this.routeOrder.indexOf(current as (typeof this.routeOrder)[number]);
    const prevIdx = idx >= 0 ? (idx - 1 + this.routeOrder.length) % this.routeOrder.length : 0;
    this.navigate(this.routeOrder[prevIdx]);
  }

  nextPage() {
    const current = this.router.url.split('?')[0];
    const idx = this.routeOrder.indexOf(current as (typeof this.routeOrder)[number]);
    const nextIdx = idx >= 0 ? (idx + 1) % this.routeOrder.length : 1;
    this.navigate(this.routeOrder[nextIdx]);
  }

  setLine(id: string) {
    this.selectedLineId.set(id);
    this.inspectedFlaconId.set(null);
  }

  selectEditionLine(id: string) {
    this.selectedLineId.set(id);
  }

  openLineInCatalog(id: string) {
    this.selectedLineId.set(id);
    this.navigate('/catalog');
  }

  getEditionTitle(line: ZvezdaLine) {
    return line.title;
  }

  activeBannerDescription() {
    return this.activeBannerLine()?.visualIdea ?? '';
  }

  prevBannerItem() {
    const len = this.bannerItems().length;
    if (len) this.bannerItemIndex.update((i) => (i - 1 + len) % len);
  }

  nextBannerItem() {
    const len = this.bannerItems().length;
    if (len) this.bannerItemIndex.update((i) => (i + 1) % len);
  }

  getLineItemsCount(lineId: string) {
    return this.flacons().filter((f) => f.lineId === lineId).length;
  }

  getLinePreviewIndex(lineId: string) {
    return this.linePreviewIndices.get(lineId) ?? 0;
  }

  getLinePreviewItem(lineId: string) {
    const items = this.flacons().filter((f) => f.lineId === lineId);
    if (!items.length) return null;
    return items[this.getLinePreviewIndex(lineId) % items.length];
  }

  prevLinePreview(lineId: string) {
    const len = this.getLineItemsCount(lineId);
    if (!len) return;
    this.linePreviewIndices.set(lineId, (this.getLinePreviewIndex(lineId) - 1 + len) % len);
  }

  nextLinePreview(lineId: string) {
    const len = this.getLineItemsCount(lineId);
    if (!len) return;
    this.linePreviewIndices.set(lineId, (this.getLinePreviewIndex(lineId) + 1) % len);
  }

  openFlaconDetail(id: string) {
    this.inspectedFlaconId.set(id);
    this.detailImageIndex.set(0);
    this.navigate('/collections');
  }

  closeFlaconDetail() {
    this.inspectedFlaconId.set(null);
    this.detailSheetOpen.set(false);
  }

  detailGallery() {
    const f = this.inspectedFlacon();
    return f ? [f.image, 'assets/Image/Главная11.jpeg'] : [];
  }

  currentDetailImage() {
    const g = this.detailGallery();
    return g[this.detailImageIndex() % Math.max(1, g.length)] ?? 'assets/Image/z5.jpeg';
  }

  prevDetailImage() {
    const len = this.detailGallery().length;
    if (len) this.detailImageIndex.update((i) => (i - 1 + len) % len);
  }

  nextDetailImage() {
    const len = this.detailGallery().length;
    if (len) this.detailImageIndex.update((i) => (i + 1) % len);
  }

  setDetailImage(i: number) {
    this.detailImageIndex.set(i);
  }

  selectDetailPerk(id: number) {
    this.activePerkIndex.set(id);
  }

  selectDetailTab(tab: 'notes' | 'ingredients' | 'shipping') {
    this.activeDetailTab.set(tab);
    this.detailSheetOpen.set(true);
  }

  flaconNotesPyramid() {
    return {
      topTitle: 'Смолы и специи',
      topDesc: 'Сухое раскрытие без резкого цитруса.',
      heartTitle: 'Древесное сердце',
      heartDesc: 'Кедр, ладан и тёплый текстильный аккорд.',
      baseTitle: 'Янтарь и уд',
      baseDesc: 'Плотный шлейф на 8+ часов.',
      shortTop: 'Верх: специи, смолы',
      shortHeart: 'Сердце: кедр, ладан',
      shortBase: 'База: амбра, уд',
    };
  }

  flaconIngredients() {
    return {
      items: ['Alcohol Denat.', 'Parfum', 'Aqua'],
      header: 'Extrait / Reserve formula',
      note: 'Хранить вдали от прямого света.',
    };
  }

  ingredientLabelRu(ing: string) {
    return ing.split(' — ')[0];
  }

  isSaved(id: string) {
    return this.savedIds().includes(id);
  }

  toggleFlacon(id: string) {
    this.savedIds.update((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    );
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

  prevFavoriteSlide() {}
  nextFavoriteSlide() {}

  submitAuth() {
    this.currentUser.set({
      name: this.authName() || 'Collector',
      email: this.authEmail() || 'member@zvezda.ru',
    });
    this.closeAuth();
  }

  logoutUser() {
    this.currentUser.set(null);
  }

  openLegal(_doc: 'terms' | 'privacy') {}

  onPointerDown(e: PointerEvent) {
    this.pointerStartX = e.clientX;
  }

  onPointerUp(e: PointerEvent) {
    const dx = e.clientX - this.pointerStartX;
    if (Math.abs(dx) > 80) {
      if (dx < 0) this.nextPage();
      else this.prevPage();
    }
  }
}
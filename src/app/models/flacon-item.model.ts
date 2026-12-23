export interface FlaconItem {
  id: string;
  name: string;
  lineId: string;
  cityOrTheme: string;
  colorName: string;
  hexColor: string;
  finish: 'glossy-opaque' | 'glass-globe' | 'textured' | 'figure';
  motif: string;
  scentProfile: string;
  imageUrl: string;
  isMoscowHub?: boolean;
}

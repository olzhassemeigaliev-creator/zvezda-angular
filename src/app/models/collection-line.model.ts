export type LaunchWave =
  | 'flagship-base'
  | 'wave-1-2'
  | 'wave-2-3'
  | 'after-launch';

export interface CollectionLine {
  id: string;
  order: number;
  title: string;
  itemsSummary: string;
  visualIdea: string;
  scentMeaning: string;
  wave: LaunchWave;
  waveLabel: string;
}

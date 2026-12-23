import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AudioMarchService {
  private audio: HTMLAudioElement | null = null;

  readonly isPlaying = signal(false);
  readonly hasError = signal(false);
  readonly trackTitle = 'Г. Свиридов — «Время, вперёд! III. Марш»';

  private getAudio(): HTMLAudioElement {
    if (!this.audio) {
      const src = encodeURI('assets/audio/Георгий_Свиридов.mp3');
      this.audio = new Audio(src);
      this.audio.loop = true;
      this.audio.preload = 'none';

      this.audio.addEventListener('ended', () => {
        this.isPlaying.set(false);
      });

      this.audio.addEventListener('error', () => {
        this.isPlaying.set(false);
        this.hasError.set(true);
      });
    }

    return this.audio;
  }

  async toggle(): Promise<void> {
    this.hasError.set(false);

    if (typeof Audio === 'undefined') {
      return;
    }

    const audio = this.getAudio();

    if (this.isPlaying()) {
      audio.pause();
      this.isPlaying.set(false);
      return;
    }

    try {
      await audio.play();
      this.isPlaying.set(true);
    } catch {
      this.isPlaying.set(false);
      this.hasError.set(true);
    }
  }
}

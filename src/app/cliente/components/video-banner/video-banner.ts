import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-video-banner',
  imports: [],
  templateUrl: './video-banner.html',
  styleUrl: './video-banner.scss',
})
export class VideoBanner {
  readonly videoSrc = '/videos/emma-promo.mp4';
  readonly posterSrc = '/images/hero-1.avif';
  readonly isPlayingModal = signal(false);

  openVideoModal(): void {
    this.isPlayingModal.set(true);
  }

  closeVideoModal(): void {
    this.isPlayingModal.set(false);
  }
}

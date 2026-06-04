import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  // Track continuous player runtime execution state flags
  isVideoPlaying = true;

  /**
   * Evaluates native media DOM element interfaces to trigger runtime toggles.
   * @param videoElement HTMLVideoElement reference passed from the DOM shell
   */
  toggleVideoPlayback(videoElement: HTMLVideoElement): void {
    if (this.isVideoPlaying) {
      videoElement.pause();
    } else {
      videoElement.play();
    }
    this.isVideoPlaying = !this.isVideoPlaying;
  }
}
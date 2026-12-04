import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { SpotlightComponent } from './components/spotlight/spotlight.component';
import { MacDockComponent } from './components/mac-dock/mac-dock.component';
import { UiService } from './services/ui.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    SpotlightComponent,
    MacDockComponent,
    CommonModule
  ],
  template: `
    <!-- Living macOS Emerald Aurora Wallpaper -->
    <div class="ambient-backdrop" aria-hidden="true">
      <div class="aurora-base"></div>
      <div class="aurora-orb orb-crown"></div>
      <div class="aurora-orb orb-emerald-left"></div>
      <div class="aurora-orb orb-jade-right"></div>
      <div class="aurora-ribbon"></div>
      <div class="ambient-grid"></div>
      <div class="ambient-vignette"></div>
    </div>
    <div class="app-container">
      <app-header></app-header>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      <app-footer></app-footer>
    </div>
    <app-mac-dock></app-mac-dock>
    <app-spotlight></app-spotlight>
    <div class="hud-toast" *ngIf="toast$ | async as msg" role="status" aria-live="polite">
      <span class="hud-check" aria-hidden="true">✓</span>
      <span>{{ msg }}</span>
    </div>
  `,
  styles: [`
    .ambient-backdrop {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }

    .aurora-base {
      position: absolute;
      inset: 0;
      background: var(--bg-canvas);
      transition: background 0.4s var(--ease-apple);
    }

    .aurora-orb {
      position: absolute;
      border-radius: 50%;
      will-change: transform, opacity;
    }

    /* Top-center #80EF80 crown spotlight (subtle) */
    .orb-crown {
      top: -22%;
      left: 50%;
      transform: translateX(-50%);
      width: min(1200px, 125vw);
      height: 560px;
      background: radial-gradient(
        ellipse 65% 58% at 50% 45%,
        rgba(128, 239, 128, 0.075) 0%,
        rgba(34, 197, 94, 0.035) 36%,
        rgba(6, 78, 59, 0.02) 62%,
        transparent 78%
      );
      filter: blur(52px);
      animation: auroraCrown 18s ease-in-out infinite alternate;
    }

    /* Soft emerald nebula on the left flank */
    .orb-emerald-left {
      top: 26%;
      left: -14%;
      width: min(720px, 85vw);
      height: min(720px, 85vw);
      background: radial-gradient(
        circle at 42% 48%,
        rgba(16, 185, 129, 0.06) 0%,
        rgba(128, 239, 128, 0.03) 34%,
        rgba(6, 78, 59, 0.02) 58%,
        transparent 76%
      );
      filter: blur(78px);
      animation: auroraDriftLeft 24s ease-in-out infinite alternate;
    }

    /* Soft mint-jade bloom along the lower-right */
    .orb-jade-right {
      bottom: -18%;
      right: -12%;
      width: min(780px, 90vw);
      height: min(680px, 85vw);
      background: radial-gradient(
        circle at 55% 50%,
        rgba(128, 239, 128, 0.06) 0%,
        rgba(52, 211, 153, 0.032) 38%,
        rgba(13, 92, 62, 0.02) 62%,
        transparent 78%
      );
      filter: blur(80px);
      animation: auroraDriftRight 28s ease-in-out infinite alternate;
    }

    /* Whisper-subtle diagonal aurora ribbon */
    .aurora-ribbon {
      position: absolute;
      top: 12%;
      left: -20%;
      width: 140%;
      height: 42vh;
      background: linear-gradient(
        105deg,
        transparent 10%,
        rgba(16, 185, 129, 0.022) 34%,
        rgba(128, 239, 128, 0.035) 50%,
        rgba(20, 83, 45, 0.02) 68%,
        transparent 90%
      );
      transform: rotate(-8deg);
      filter: blur(62px);
      animation: auroraSweep 30s ease-in-out infinite alternate;
    }

    /* Light-mode tuning: whisper-soft mint wash */
    :host-context(:root:not(.dark-mode)) .orb-crown {
      background: radial-gradient(
        ellipse 65% 58% at 50% 45%,
        rgba(128, 239, 128, 0.11) 0%,
        rgba(52, 211, 153, 0.045) 45%,
        transparent 76%
      );
    }

    :host-context(:root:not(.dark-mode)) .orb-emerald-left {
      background: radial-gradient(
        circle at 42% 48%,
        rgba(128, 239, 128, 0.085) 0%,
        rgba(16, 185, 129, 0.035) 48%,
        transparent 74%
      );
    }

    :host-context(:root:not(.dark-mode)) .orb-jade-right {
      background: radial-gradient(
        circle at 55% 50%,
        rgba(52, 211, 153, 0.07) 0%,
        rgba(128, 239, 128, 0.055) 45%,
        transparent 74%
      );
    }

    /* Subtle coordinate dot matrix */
    .ambient-grid {
      position: absolute;
      inset: 0;
      opacity: 0.18;
      background-image: radial-gradient(rgba(var(--code-rgb), 0.12) 1px, transparent 1px);
      background-size: 36px 36px;
      mask-image: radial-gradient(ellipse 92% 82% at 50% 42%, #000 18%, transparent 86%);
      -webkit-mask-image: radial-gradient(ellipse 92% 82% at 50% 42%, #000 18%, transparent 86%);
    }

    /* Soft cinematic edge depth so center glows pop */
    .ambient-vignette {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 88% 84% at 50% 45%, transparent 56%, rgba(0, 0, 0, 0.34) 100%);
    }

    :host-context(:root:not(.dark-mode)) .ambient-vignette {
      background: radial-gradient(ellipse 88% 84% at 50% 45%, transparent 62%, rgba(21, 128, 61, 0.05) 100%);
    }

    @keyframes auroraCrown {
      0% { transform: translateX(-50%) translateY(0) scale(1); opacity: 0.92; }
      100% { transform: translateX(-48%) translateY(18px) scale(1.06); opacity: 1; }
    }

    @keyframes auroraDriftLeft {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(48px, -36px) scale(1.08); }
    }

    @keyframes auroraDriftRight {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(-44px, -28px) scale(1.07); }
    }

    @keyframes auroraSweep {
      0% { transform: rotate(-8deg) translateY(0); opacity: 0.8; }
      100% { transform: rotate(-5deg) translateY(28px); opacity: 1; }
    }

    @media (prefers-reduced-motion: reduce) {
      .aurora-orb,
      .aurora-ribbon {
        animation: none;
      }
    }

    .app-container {
      position: relative;
      z-index: 1;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .main-content {
      flex: 1;
    }

    .hud-toast {
      position: fixed;
      top: 78px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2100;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 9px 16px;
      border-radius: 999px;
      background: var(--glass-bg-strong);
      border: 1px solid rgba(var(--code-rgb), 0.45);
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45), var(--specular-top);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      color: var(--text-heading);
      font-family: var(--font-mono);
      font-size: 0.76rem;
      animation: toastSlide 0.22s var(--ease-apple);
    }

    .hud-check {
      color: var(--accent-code);
      font-weight: 700;
    }

    @keyframes toastSlide {
      from { opacity: 0; transform: translate(-50%, -8px) scale(0.96); }
      to { opacity: 1; transform: translate(-50%, 0) scale(1); }
    }
  `]
})
export class AppComponent {
  title = 'Kalana Warnakulasooriya — Portfolio';
  readonly toast$ = this.ui.toastMessage$;

  constructor(private ui: UiService) {}
}

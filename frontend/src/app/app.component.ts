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
    <div class="ambient-backdrop" aria-hidden="true">
      <div class="ambient-glow ambient-glow-top"></div>
      <div class="ambient-grid"></div>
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

    .ambient-glow-top {
      position: absolute;
      top: -18%;
      left: 50%;
      transform: translateX(-50%);
      width: min(1200px, 120vw);
      height: 540px;
      background: var(--bg-ambient);
      filter: blur(20px);
    }

    .ambient-grid {
      position: absolute;
      inset: 0;
      opacity: 0.28;
      background-image: radial-gradient(rgba(142, 142, 147, 0.16) 1px, transparent 1px);
      background-size: 32px 32px;
      mask-image: radial-gradient(ellipse 80% 60% at 50% 15%, #000 10%, transparent 75%);
      -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 15%, #000 10%, transparent 75%);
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

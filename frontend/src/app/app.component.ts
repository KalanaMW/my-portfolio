import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, CommonModule],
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
  `]
})
export class AppComponent {
  title = 'Kalana Warnakulasooriya — Portfolio';
}

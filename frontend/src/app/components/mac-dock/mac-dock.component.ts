import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CV_FILENAME, CV_URL, SOCIAL_PROFILES, SocialProfile } from '../../data/socials.data';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-mac-dock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="dock-shell" [class.hidden]="hideNearFooter" aria-label="Quick social and action dock">
      <div class="mac-dock">
        <a
          *ngFor="let social of socials"
          [href]="social.url"
          target="_blank"
          rel="noopener noreferrer"
          class="dock-item"
          [attr.aria-label]="social.name + ' (' + social.handle + ')'"
          [attr.data-tooltip]="social.name"
        >
          <ng-container [ngSwitch]="social.id">
            <!-- LinkedIn -->
            <svg *ngSwitchCase="'linkedin'" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            <!-- GitHub -->
            <svg *ngSwitchCase="'github'" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <!-- WhatsApp -->
            <svg *ngSwitchCase="'whatsapp'" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.016c0 1.766.461 3.489 1.336 5.008L2 22l5.102-1.336a9.96 9.96 0 0 0 4.929 1.258h.004c5.52 0 10.012-4.492 10.012-10.016A9.95 9.95 0 0 0 19.12 4.93 9.947 9.947 0 0 0 12.031 2zm5.828 14.172c-.246.695-1.434 1.328-1.984 1.41-.508.074-1.168.105-1.883-.121-.434-.137-.992-.324-1.707-.633-3.004-1.297-4.965-4.324-5.117-4.523-.148-.199-1.223-1.629-1.223-3.105 0-1.477.773-2.203 1.047-2.504.273-.301.598-.375.797-.375.199 0 .398.004.574.012.184.008.43-.07.672.512.246.598.844 2.066.918 2.215.074.148.125.324.023.523-.102.199-.148.324-.297.5-.148.172-.316.387-.449.52-.148.148-.305.312-.129.613.172.301.77 1.273 1.656 2.062 1.141 1.016 2.102 1.332 2.402 1.48.301.148.477.125.652-.074.176-.199.75-.875.949-1.176.199-.301.398-.25.672-.148.273.102 1.746.824 2.047.973.301.148.5.223.574.348.074.125.074.723-.172 1.418z"/>
            </svg>
            <!-- Instagram -->
            <svg *ngSwitchCase="'instagram'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
            <!-- Threads -->
            <svg *ngSwitchCase="'threads'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4"/>
              <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/>
            </svg>
            <!-- X -->
            <svg *ngSwitchCase="'x'" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            <!-- Facebook -->
            <svg *ngSwitchCase="'facebook'" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
            </svg>
          </ng-container>
        </a>

        <span class="dock-divider" aria-hidden="true"></span>

        <button
          type="button"
          class="dock-item"
          (click)="copyEmail()"
          aria-label="Copy email address"
          data-tooltip="Copy Email"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
        </button>

        <button
          type="button"
          class="dock-item accent-item"
          (click)="openSpotlight()"
          aria-label="Open Spotlight search (Command K)"
          data-tooltip="Spotlight (⌘K)"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </button>

        <a
          [href]="cvUrl"
          [attr.download]="cvFilename"
          class="dock-item"
          aria-label="Download CV PDF"
          data-tooltip="Download CV"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        </a>
      </div>
    </aside>
  `,
  styles: [`
    .dock-shell {
      position: fixed;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 900;
      transition: opacity 0.28s var(--ease-apple), transform 0.28s var(--ease-apple);
    }

    .dock-shell.hidden {
      opacity: 0;
      pointer-events: none;
      transform: translate(-50%, 18px);
    }

    .mac-dock {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 6px 8px;
      border-radius: 20px;
      background: var(--glass-bg-strong);
      border: 1px solid var(--window-border);
      box-shadow:
        0 18px 46px rgba(0, 0, 0, 0.42),
        0 0 0 1px rgba(var(--code-rgb), 0.08),
        var(--specular-top);
      backdrop-filter: blur(26px) saturate(180%);
      -webkit-backdrop-filter: blur(26px) saturate(180%);
    }

    .dock-item {
      position: relative;
      width: 38px;
      height: 38px;
      border-radius: 12px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.22s var(--ease-apple), color 0.18s ease, background-color 0.18s ease, border-color 0.18s ease;
    }

    .dock-item:hover {
      transform: translateY(-6px) scale(1.12);
      color: var(--accent-code);
      background: var(--surface-pill-active);
      border-color: rgba(var(--code-rgb), 0.34);
    }

    .dock-item.accent-item {
      color: var(--accent-code);
    }

    /* macOS Floating Tooltip */
    .dock-item::after {
      content: attr(data-tooltip);
      position: absolute;
      bottom: calc(100% + 10px);
      left: 50%;
      transform: translateX(-50%) translateY(4px);
      padding: 4px 9px;
      border-radius: 8px;
      background: var(--glass-bg-strong);
      border: 1px solid var(--border-strong);
      color: var(--text-heading);
      font-family: var(--font-mono);
      font-size: 0.66rem;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.16s ease, transform 0.16s var(--ease-apple);
      box-shadow: var(--shadow-md);
    }

    .dock-item:hover::after {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .dock-divider {
      width: 1px;
      height: 22px;
      margin: 0 4px;
      background: var(--border-strong);
    }

    @media (max-width: 640px) {
      .dock-shell {
        bottom: 12px;
        max-width: calc(100vw - 20px);
      }

      .mac-dock {
        overflow-x: auto;
        max-width: 100%;
        scrollbar-width: none;
        padding: 5px 6px;
        gap: 2px;
      }

      .mac-dock::-webkit-scrollbar {
        display: none;
      }

      .dock-item {
        width: 34px;
        height: 34px;
        flex-shrink: 0;
      }

      .dock-item:hover {
        transform: none;
      }

      .dock-item::after {
        display: none;
      }
    }
  `]
})
export class MacDockComponent {
  readonly socials: SocialProfile[] = SOCIAL_PROFILES;
  readonly cvUrl = CV_URL;
  readonly cvFilename = CV_FILENAME;

  hideNearFooter = false;

  constructor(private ui: UiService) {}

  @HostListener('window:scroll')
  onScroll() {
    const distanceFromBottom =
      document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
    this.hideNearFooter = distanceFromBottom < 180;
  }

  copyEmail() {
    this.ui.copyEmail();
  }

  openSpotlight() {
    this.ui.openSpotlight();
  }
}

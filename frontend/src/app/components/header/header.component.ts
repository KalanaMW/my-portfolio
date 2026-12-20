import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  OnInit,
  QueryList,
  ViewChild,
  ViewChildren
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ThemeService } from '../../services/theme.service';
import { UiService } from '../../services/ui.service';

interface NavItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header" [class.scrolled]="isScrolled">
      <nav class="navbar" aria-label="Primary navigation">
        <!-- Left: Apple-style stacked identity -->
        <a href="#home" class="brand-link" (click)="scrollTo('home', $event)">
          <img src="assets/logo.png" alt="KW Logo" class="brand-logo" width="30" height="30" />
          <span class="brand-text">
            <span class="brand-name">Kalana Warnakulasooriya</span>
            <span class="brand-role">Associate Software Engineer</span>
          </span>
        </a>

        <!-- Center: Floating macOS Glass Segmented Control with Sliding Indicator -->
        <div class="nav-pill-wrap">
          <div #navPill class="nav-pill" role="navigation" aria-label="Page sections">
            <span
              class="nav-indicator"
              [class.ready]="indicatorReady"
              [class.animate]="indicatorAnimate"
              [style.--indicator-duration]="indicatorDuration + 'ms'"
              [style.transform]="'translate3d(' + indicatorLeft + 'px, 0, 0)'"
              [style.width.px]="indicatorWidth"
              aria-hidden="true"
            ></span>
            <a
              #navLinkEl
              *ngFor="let item of navItems"
              [href]="'#' + item.id"
              [attr.data-section]="item.id"
              class="nav-link"
              [class.active]="activeSection === item.id"
              (click)="scrollTo(item.id, $event)"
            >
              {{ item.label }}
            </a>
          </div>
        </div>

        <!-- Right: External links + Spotlight + Theme Control -->
        <div class="nav-actions">
          <a
            href="https://www.linkedin.com/in/kalana-madhumalka-19b787334"
            target="_blank"
            rel="noopener noreferrer"
            class="action-link"
          >
            <span>LinkedIn</span>
            <span class="arrow" aria-hidden="true">↗</span>
          </a>
          <a
            href="assets/cv/Kalana_Warnakulasooriya_CV.pdf?v=20261220"
            target="_blank"
            rel="noopener noreferrer"
            class="action-link"
          >
            <span>Resume</span>
            <span class="arrow" aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            class="spotlight-trigger"
            (click)="openSpotlight()"
            aria-label="Open Spotlight search (Command K)"
            title="Spotlight Search (⌘K)"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <kbd>⌘K</kbd>
          </button>

          <button
            type="button"
            class="theme-toggle"
            (click)="toggleTheme()"
            [attr.aria-label]="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
            [title]="isDarkMode ? 'Light mode' : 'Dark mode'"
          >
            <svg *ngIf="!isDarkMode" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
            </svg>
            <svg *ngIf="isDarkMode" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </button>

          <button
            type="button"
            class="nav-toggle"
            [class.open]="isMenuOpen"
            (click)="toggleMenu()"
            aria-controls="mobile-navigation"
            [attr.aria-expanded]="isMenuOpen"
            [attr.aria-label]="isMenuOpen ? 'Close menu' : 'Open menu'"
          >
            <span class="bar"></span>
            <span class="bar"></span>
          </button>
        </div>
      </nav>

      <!-- Mobile / Compact macOS Glass Sheet -->
      <div
        id="mobile-navigation"
        class="mobile-sheet"
        [class.active]="isMenuOpen"
        [attr.inert]="!isMenuOpen ? '' : null"
      >
        <div class="mobile-sheet-grid">
          <a
            *ngFor="let item of navItems"
            [href]="'#' + item.id"
            class="mobile-link"
            [class.active]="activeSection === item.id"
            (click)="scrollTo(item.id, $event)"
          >
            {{ item.label }}
          </a>
        </div>
        <div class="mobile-sheet-footer">
          <a
            href="https://www.linkedin.com/in/kalana-madhumalka-19b787334"
            target="_blank"
            rel="noopener noreferrer"
            class="mobile-action"
            (click)="closeMenu()"
          >
            LinkedIn ↗
          </a>
          <a
            href="assets/cv/Kalana_Warnakulasooriya_CV.pdf?v=20261220"
            download="Kalana_Warnakulasooriya_CV.pdf"
            class="mobile-action primary"
            (click)="closeMenu()"
          >
            Download Resume ↓
          </a>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      transition: background-color 0.35s var(--ease-apple), border-color 0.35s var(--ease-apple), backdrop-filter 0.35s var(--ease-apple);
      background: transparent;
      border-bottom: 1px solid transparent;
    }

    .header.scrolled {
      background: rgba(246, 248, 247, 0.74);
      backdrop-filter: blur(22px) saturate(180%);
      -webkit-backdrop-filter: blur(22px) saturate(180%);
      border-bottom-color: var(--border-color);
    }

    :host-context(.dark-mode) .header.scrolled {
      background: rgba(10, 11, 12, 0.76);
    }

    .navbar {
      max-width: 1320px;
      margin: 0 auto;
      padding: 0 24px;
      height: 64px;
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: 16px;
    }

    /* Brand */
    .brand-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      transition: opacity 0.2s ease;
    }

    .brand-link:hover {
      opacity: 0.85;
    }

    .brand-logo {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      object-fit: cover;
      border: 1px solid var(--border-strong);
      box-shadow: var(--shadow-sm);
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      line-height: 1.18;
    }

    .brand-name {
      font-size: 0.84rem;
      font-weight: 600;
      letter-spacing: -0.015em;
      color: var(--text-heading);
      white-space: nowrap;
    }

    .brand-role {
      font-size: 0.69rem;
      font-weight: 400;
      color: var(--text-tertiary);
      letter-spacing: -0.005em;
      white-space: nowrap;
    }

    /* Center macOS Segmented Pill */
    .nav-pill-wrap {
      display: flex;
      justify-content: center;
      min-width: 0;
    }

    .nav-pill {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 4px;
      border-radius: 999px;
      background: var(--surface-pill);
      border: 1px solid var(--border-color);
      box-shadow: var(--specular-top), 0 6px 24px rgba(0, 0, 0, 0.16);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
    }

    /* True sliding Apple segmented indicator + top green glow bar */
    .nav-indicator {
      position: absolute;
      top: 4px;
      left: 0;
      height: calc(100% - 8px);
      border-radius: 999px;
      background: var(--surface-pill-active);
      box-shadow: 0 1px 6px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(var(--code-rgb), 0.22);
      pointer-events: none;
      opacity: 0;
      will-change: transform, width;
      z-index: 0;
    }

    .nav-indicator.ready {
      opacity: 1;
    }

    .nav-indicator.animate {
      transition-property: transform, width, opacity;
      transition-duration: var(--indicator-duration, 650ms), var(--indicator-duration, 650ms), 240ms;
      transition-timing-function: cubic-bezier(0.45, 0, 0.35, 1), cubic-bezier(0.45, 0, 0.35, 1), ease;
    }

    .nav-indicator::before {
      content: '';
      position: absolute;
      top: -5px;
      left: 50%;
      transform: translateX(-50%);
      width: 24px;
      height: 2px;
      border-radius: 999px;
      background: var(--accent-code);
      box-shadow: 0 0 12px rgba(var(--code-rgb), 0.9);
      opacity: 0.95;
    }

    .nav-link {
      position: relative;
      z-index: 1;
      font-size: 0.77rem;
      font-weight: 500;
      letter-spacing: -0.005em;
      color: var(--text-secondary);
      padding: 6px 11px;
      border-radius: 999px;
      white-space: nowrap;
      transition: color 0.42s cubic-bezier(0.45, 0, 0.35, 1);
    }

    .nav-link:hover {
      color: var(--text-heading);
    }

    .nav-link.active {
      color: var(--accent-code);
    }

    /* Right quick actions */
    .nav-actions {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      justify-self: end;
    }

    .action-link {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 0.78rem;
      font-weight: 500;
      letter-spacing: -0.005em;
      color: var(--text-secondary);
      white-space: nowrap;
      transition: color 0.2s ease;
    }

    .action-link .arrow {
      font-size: 0.72rem;
      opacity: 0.7;
      transition: transform 0.2s var(--ease-apple), opacity 0.2s ease;
    }

    .action-link:hover {
      color: var(--accent-code);
    }

    .action-link:hover .arrow {
      transform: translate(1.5px, -1.5px);
      opacity: 1;
    }

    .spotlight-trigger {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 32px;
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid var(--border-color);
      background: var(--surface-pill);
      color: var(--text-secondary);
      font-family: var(--font-mono);
      font-size: 0.7rem;
      box-shadow: var(--specular-top);
      transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
    }

    .spotlight-trigger kbd {
      font-family: inherit;
      font-size: 0.68rem;
      color: var(--accent-code);
    }

    .spotlight-trigger:hover {
      color: var(--text-heading);
      border-color: rgba(var(--code-rgb), 0.45);
      background: var(--surface-pill-active);
    }

    .theme-toggle {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      background: var(--surface-pill);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.25s var(--ease-apple);
      box-shadow: var(--specular-top);
    }

    .theme-toggle:hover {
      color: var(--text-heading);
      border-color: var(--border-strong);
      background: var(--surface-pill-active);
      transform: scale(1.05);
    }

    /* Compact menu toggle */
    .nav-toggle {
      display: none;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      background: var(--surface-pill);
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 5px;
      padding: 0;
    }

    .bar {
      width: 15px;
      height: 1.5px;
      background: var(--text-heading);
      border-radius: 2px;
      transition: transform 0.25s var(--ease-apple), opacity 0.2s ease;
    }

    .nav-toggle.open .bar:first-child {
      transform: translateY(3.25px) rotate(45deg);
    }

    .nav-toggle.open .bar:last-child {
      transform: translateY(-3.25px) rotate(-45deg);
    }

    /* Mobile Frosted Sheet */
    .mobile-sheet {
      display: none;
      position: fixed;
      top: 72px;
      left: 16px;
      right: 16px;
      padding: 16px;
      border-radius: 20px;
      background: var(--glass-bg-strong);
      border: 1px solid var(--glass-border-strong);
      box-shadow: var(--glass-shadow-strong), var(--specular-top);
      backdrop-filter: blur(28px) saturate(180%);
      -webkit-backdrop-filter: blur(28px) saturate(180%);
      opacity: 0;
      transform: translateY(-10px) scale(0.98);
      pointer-events: none;
      transition: opacity 0.25s var(--ease-apple), transform 0.25s var(--ease-apple);
    }

    .mobile-sheet.active {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: auto;
    }

    .mobile-sheet-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
      margin-bottom: 12px;
    }

    .mobile-link {
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--text-secondary);
      text-align: center;
      padding: 9px 8px;
      border-radius: 10px;
      background: var(--surface-subtle);
      border: 1px solid transparent;
      transition: all 0.2s ease;
    }

    .mobile-link.active,
    .mobile-link:hover {
      color: var(--accent-code);
      background: var(--surface-pill-active);
      border-color: var(--border-color);
    }

    .mobile-sheet-footer {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      padding-top: 10px;
      border-top: 1px solid var(--border-color);
    }

    .mobile-action {
      font-size: 0.78rem;
      font-weight: 500;
      text-align: center;
      padding: 9px 12px;
      border-radius: 10px;
      color: var(--text-heading);
      border: 1px solid var(--border-color);
      background: var(--surface-subtle);
    }

    .mobile-action.primary {
      background: var(--accent);
      color: var(--accent-contrast);
      border-color: transparent;
    }

    @media (max-width: 1180px) {
      .navbar {
        grid-template-columns: 1fr auto;
      }

      .nav-pill-wrap,
      .action-link {
        display: none;
      }

      .nav-toggle {
        display: inline-flex;
      }

      .mobile-sheet {
        display: block;
      }
    }

    @media (max-width: 520px) {
      .navbar {
        padding: 0 16px;
        height: 58px;
      }

      .brand-role {
        display: none;
      }

      .brand-name {
        font-size: 0.82rem;
      }

      .mobile-sheet-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
  `]
})
export class HeaderComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('navPill') navPill?: ElementRef<HTMLElement>;
  @ViewChildren('navLinkEl') navLinkEls?: QueryList<ElementRef<HTMLAnchorElement>>;

  readonly navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'awards', label: 'Awards' },
    { id: 'activities', label: 'Activities' },
    { id: 'contact', label: 'Contact' }
  ];

  isMenuOpen = false;
  isScrolled = false;
  isDarkMode = true;
  activeSection = 'home';

  indicatorLeft = 0;
  indicatorWidth = 0;
  indicatorDuration = 650;
  indicatorReady = false;
  indicatorAnimate = false;

  private subscriptions = new Subscription();
  private isProgrammaticScroll = false;
  private scrollRafPending = false;
  private resizeObserver?: ResizeObserver;
  private lastPillWidth = 0;
  private initRaf?: number;
  private enableAnimTimer?: ReturnType<typeof setTimeout>;

  private readonly sectionToNavMap: Record<string, string> = {
    github: 'projects',
    references: 'activities'
  };

  constructor(
    private themeService: ThemeService,
    private uiService: UiService,
    private ngZone: NgZone
  ) {}

  ngOnInit() {
    this.subscriptions.add(
      this.themeService.darkMode$.subscribe(isDark => (this.isDarkMode = isDark))
    );

    this.subscriptions.add(
      this.uiService.programmaticNav$.subscribe(nav => {
        if (nav) {
          this.isProgrammaticScroll = true;
          const mappedId = this.sectionToNavMap[nav.sectionId] ?? nav.sectionId;
          const glideDuration = Math.round(
            Math.min(1250, Math.max(620, nav.duration * 0.96))
          );
          if (this.navItems.some(item => item.id === mappedId)) {
            this.setActiveSection(mappedId, glideDuration);
          }
        } else {
          this.isProgrammaticScroll = false;
          this.updateScrollState();
        }
      })
    );

    this.updateScrollState();
  }

  ngAfterViewInit() {
    // Measure initial active tab without sliding in from x=0, then enable smooth glides
    this.initRaf = requestAnimationFrame(() => {
      this.initRaf = undefined;
      this.measureIndicator();
      if (this.navPill?.nativeElement) {
        this.lastPillWidth = this.navPill.nativeElement.getBoundingClientRect().width;
      }
      this.scheduleEnableAnimation();
    });

    if (typeof ResizeObserver !== 'undefined' && this.navPill?.nativeElement) {
      this.resizeObserver = new ResizeObserver(entries => {
        const width = entries[0]?.contentRect?.width ?? 0;
        if (this.lastPillWidth > 0 && Math.abs(width - this.lastPillWidth) < 1) {
          return;
        }
        this.lastPillWidth = width;
        this.ngZone.run(() => this.repositionForLayout());
      });
      this.resizeObserver.observe(this.navPill.nativeElement);
    }

    document.fonts?.ready?.then(() => {
      this.ngZone.run(() => this.repositionForLayout());
    });
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
    this.resizeObserver?.disconnect();
    if (this.initRaf !== undefined) cancelAnimationFrame(this.initRaf);
    if (this.enableAnimTimer) clearTimeout(this.enableAnimTimer);
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    if (this.scrollRafPending) return;
    this.scrollRafPending = true;
    requestAnimationFrame(() => {
      this.scrollRafPending = false;
      this.updateScrollState();
    });
  }

  @HostListener('window:resize')
  onWindowResize() {
    if (window.innerWidth > 1180 && this.isMenuOpen) {
      this.closeMenu();
    }
    this.repositionForLayout();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isMenuOpen) this.closeMenu();
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  scrollTo(sectionId: string, event?: Event) {
    event?.preventDefault();
    this.closeMenu();

    const duration = this.uiService.scrollToSection(sectionId);
    // If already aligned with target (duration === 0), still glide indicator if tab differed
    if (duration === 0) {
      this.setActiveSection(sectionId);
    }
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  openSpotlight() {
    this.closeMenu();
    this.uiService.openSpotlight();
  }

  private setActiveSection(sectionId: string, preferredDurationMs?: number) {
    if (this.activeSection !== sectionId) {
      this.activeSection = sectionId;
      this.syncIndicator(preferredDurationMs);
    }
  }

  private getActiveNavElement(): HTMLAnchorElement | null {
    const links = this.navLinkEls?.toArray();
    if (!links?.length) return null;
    const target = links.find(
      ref => ref.nativeElement.getAttribute('data-section') === this.activeSection
    );
    const el = target?.nativeElement ?? null;
    return el && el.offsetWidth > 0 ? el : null;
  }

  private measureIndicator() {
    const el = this.getActiveNavElement();
    if (!el) return;
    this.indicatorLeft = el.offsetLeft;
    this.indicatorWidth = el.offsetWidth;
    this.indicatorReady = true;
  }

  private scheduleEnableAnimation() {
    if (this.enableAnimTimer) {
      clearTimeout(this.enableAnimTimer);
    }
    this.enableAnimTimer = setTimeout(() => {
      this.enableAnimTimer = undefined;
      this.indicatorAnimate = true;
    }, 60);
  }

  private repositionForLayout() {
    if (this.isProgrammaticScroll) return;
    const el = this.getActiveNavElement();
    if (!el) return;
    const nextLeft = el.offsetLeft;
    const nextWidth = el.offsetWidth;
    if (this.indicatorReady && nextLeft === this.indicatorLeft && nextWidth === this.indicatorWidth) {
      return;
    }
    this.indicatorAnimate = false;
    this.indicatorLeft = nextLeft;
    this.indicatorWidth = nextWidth;
    this.indicatorReady = true;
    this.scheduleEnableAnimation();
  }

  private syncIndicator(preferredDurationMs?: number) {
    const el = this.getActiveNavElement();
    if (!el) return;

    if (this.enableAnimTimer) {
      clearTimeout(this.enableAnimTimer);
      this.enableAnimTimer = undefined;
    }

    const targetLeft = el.offsetLeft;
    const targetWidth = el.offsetWidth;
    const travelPx = Math.abs(targetLeft - this.indicatorLeft);

    this.indicatorAnimate = true;
    this.indicatorDuration =
      preferredDurationMs !== undefined
        ? preferredDurationMs
        : Math.round(Math.min(820, Math.max(540, 460 + travelPx * 0.95)));

    this.indicatorLeft = targetLeft;
    this.indicatorWidth = targetWidth;
    this.indicatorReady = true;
  }

  private updateScrollState() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    this.isScrolled = scrollY > 24;

    if (this.isProgrammaticScroll) return;

    // If scrolled right to the bottom, highlight Contact cleanly
    const nearBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom) {
      this.setActiveSection('contact');
      return;
    }

    const triggerOffset = 180;
    let current = 'home';
    for (const item of this.navItems) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= triggerOffset) {
        current = item.id;
      }
    }
    this.setActiveSection(current);
  }
}

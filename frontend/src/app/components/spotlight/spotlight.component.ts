import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UiService } from '../../services/ui.service';
import { ThemeService } from '../../services/theme.service';
import { CV_FILENAME, CV_URL, SOCIAL_PROFILES } from '../../data/socials.data';

interface SpotlightAction {
  id: string;
  label: string;
  subtitle: string;
  group: 'Quick Actions' | 'Navigate' | 'Socials' | 'Highlights';
  keywords: string;
  shortcut?: string;
  run: () => void;
}

@Component({
  selector: 'app-spotlight',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div
      class="spotlight-backdrop"
      *ngIf="isOpen"
      (click)="onBackdropClick($event)"
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight command palette"
    >
      <div class="spotlight-panel">
        <div class="spotlight-input-row">
          <svg class="search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            #searchInput
            type="text"
            class="spotlight-input"
            [(ngModel)]="query"
            (ngModelChange)="onQueryChange()"
            (keydown)="onInputKeydown($event)"
            placeholder="Search sections, socials, projects, skills, or actions..."
            autocomplete="off"
            spellcheck="false"
          />
          <kbd class="esc-key">ESC</kbd>
        </div>

        <div class="spotlight-results" *ngIf="filteredActions.length > 0; else emptyState">
          <ng-container *ngFor="let group of groupedResults">
            <div class="group-label">{{ group.name }}</div>
            <button
              type="button"
              class="result-item"
              *ngFor="let item of group.items"
              [class.selected]="item.flatIndex === selectedIndex"
              (mouseenter)="selectedIndex = item.flatIndex"
              (click)="execute(item.action)"
            >
              <span class="result-text">
                <strong>{{ item.action.label }}</strong>
                <span>{{ item.action.subtitle }}</span>
              </span>
              <span class="result-meta" *ngIf="item.action.shortcut">{{ item.action.shortcut }}</span>
            </button>
          </ng-container>
        </div>

        <ng-template #emptyState>
          <div class="spotlight-empty">
            No matches for "{{ query }}". Try "CV", "GitHub", "WhatsApp", "Lankem", or "Theme".
          </div>
        </ng-template>

        <div class="spotlight-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Open</span>
          <span><kbd>⌘K</kbd> Toggle Spotlight</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .spotlight-backdrop {
      position: fixed;
      inset: 0;
      z-index: 2000;
      background: rgba(0, 0, 0, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: min(14vh, 110px) 16px 24px;
      animation: fadeInBg 0.16s ease-out;
    }

    @keyframes fadeInBg {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .spotlight-panel {
      width: 100%;
      max-width: 580px;
      border-radius: 20px;
      background: var(--glass-bg-strong);
      border: 1px solid var(--window-border);
      box-shadow:
        0 34px 90px rgba(0, 0, 0, 0.6),
        0 0 0 1px rgba(var(--code-rgb), 0.12),
        var(--specular-top);
      backdrop-filter: blur(32px) saturate(180%);
      -webkit-backdrop-filter: blur(32px) saturate(180%);
      overflow: hidden;
      animation: popIn 0.2s var(--ease-apple);
    }

    @keyframes popIn {
      from { opacity: 0; transform: translateY(-10px) scale(0.97); }
      to { opacity: 1; transform: none; }
    }

    .spotlight-input-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 15px 18px;
      border-bottom: 1px solid var(--border-color);
    }

    .search-icon {
      color: var(--accent-code);
      flex-shrink: 0;
    }

    .spotlight-input {
      flex: 1;
      border: 0;
      background: transparent;
      color: var(--text-heading);
      font-size: 0.96rem;
      outline: none;
    }

    .spotlight-input::placeholder {
      color: var(--text-tertiary);
    }

    .esc-key,
    .spotlight-footer kbd {
      font-family: var(--font-mono);
      font-size: 0.66rem;
      color: var(--text-tertiary);
      padding: 2px 6px;
      border-radius: 6px;
      border: 1px solid var(--border-color);
      background: var(--surface-subtle);
    }

    .spotlight-results {
      max-height: min(54vh, 400px);
      overflow-y: auto;
      padding: 8px;
    }

    .group-label {
      font-family: var(--font-mono);
      font-size: 0.64rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: var(--accent-code);
      padding: 10px 10px 5px;
    }

    .result-item {
      width: 100%;
      border: 1px solid transparent;
      background: transparent;
      border-radius: 12px;
      padding: 9px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      text-align: left;
      transition: background-color 0.14s ease, border-color 0.14s ease;
    }

    .result-item.selected {
      background: var(--surface-pill-active);
      border-color: rgba(var(--code-rgb), 0.3);
    }

    .result-text {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }

    .result-text strong {
      font-size: 0.86rem;
      font-weight: 500;
      color: var(--text-heading);
    }

    .result-text span {
      font-size: 0.74rem;
      color: var(--text-tertiary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .result-meta {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      color: var(--accent-code);
      flex-shrink: 0;
    }

    .spotlight-empty {
      padding: 28px 20px;
      text-align: center;
      font-size: 0.85rem;
      color: var(--text-secondary);
    }

    .spotlight-footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 14px;
      padding: 10px 16px;
      border-top: 1px solid var(--border-color);
      font-size: 0.7rem;
      color: var(--text-tertiary);
    }

    .spotlight-footer span {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
  `]
})
export class SpotlightComponent implements OnInit, OnDestroy {
  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  isOpen = false;
  query = '';
  selectedIndex = 0;
  allActions: SpotlightAction[] = [];
  filteredActions: SpotlightAction[] = [];
  groupedResults: { name: string; items: { action: SpotlightAction; flatIndex: number }[] }[] = [];

  private sub?: { unsubscribe(): void };

  constructor(
    private ui: UiService,
    private theme: ThemeService
  ) {}

  ngOnInit() {
    this.buildActions();
    this.sub = this.ui.spotlightOpen$.subscribe(open => {
      this.isOpen = open;
      if (open) {
        this.query = '';
        this.selectedIndex = 0;
        this.filterActions();
        document.body.style.overflow = 'hidden';
        setTimeout(() => this.searchInput?.nativeElement.focus(), 20);
      } else {
        document.body.style.overflow = '';
      }
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
    if (this.isOpen) document.body.style.overflow = '';
  }

  @HostListener('document:keydown', ['$event'])
  onGlobalKeydown(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.ui.toggleSpotlight();
      return;
    }
    if (this.isOpen && event.key === 'Escape') {
      event.preventDefault();
      this.ui.closeSpotlight();
    }
  }

  onInputKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (this.filteredActions.length) {
        this.selectedIndex = (this.selectedIndex + 1) % this.filteredActions.length;
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (this.filteredActions.length) {
        this.selectedIndex = (this.selectedIndex - 1 + this.filteredActions.length) % this.filteredActions.length;
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const chosen = this.filteredActions[this.selectedIndex];
      if (chosen) this.execute(chosen);
    }
  }

  onQueryChange() {
    this.selectedIndex = 0;
    this.filterActions();
  }

  onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.ui.closeSpotlight();
    }
  }

  execute(action: SpotlightAction) {
    this.ui.closeSpotlight();
    setTimeout(() => action.run(), 40);
  }

  private buildActions() {
    const quick: SpotlightAction[] = [
      {
        id: 'download-cv',
        label: 'Download CV (PDF)',
        subtitle: 'Kalana Warnakulasooriya — Associate Software Engineer',
        group: 'Quick Actions',
        keywords: 'cv resume pdf download hire',
        shortcut: 'PDF ↓',
        run: () => {
          const a = document.createElement('a');
          a.href = CV_URL;
          a.download = CV_FILENAME;
          a.click();
          this.ui.showToast('Downloading Kalana_Warnakulasooriya_CV.pdf');
        }
      },
      {
        id: 'view-cv',
        label: 'Preview CV in New Tab',
        subtitle: 'Open PDF directly in browser',
        group: 'Quick Actions',
        keywords: 'cv resume preview view open',
        shortcut: '↗',
        run: () => window.open(CV_URL, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'copy-email',
        label: 'Copy Email Address',
        subtitle: 'kalanam890@gmail.com',
        group: 'Quick Actions',
        keywords: 'email mail copy contact kalanam890',
        shortcut: 'Copy',
        run: () => {
          this.ui.copyEmail();
        }
      },
      {
        id: 'toggle-theme',
        label: 'Toggle Dark / Light Mode',
        subtitle: 'Switch between macOS Obsidian Dark and Sonoma Light',
        group: 'Quick Actions',
        keywords: 'theme dark light mode appearance color',
        shortcut: 'Theme',
        run: () => {
          this.theme.toggleTheme();
          this.ui.showToast(this.theme.isDarkMode() ? 'Switched to Dark Mode' : 'Switched to Light Mode');
        }
      }
    ];

    const nav: SpotlightAction[] = [
      { id: 'nav-home', label: 'Home', subtitle: 'macOS Hero Stage & Overview', group: 'Navigate', keywords: 'home top hero start', run: () => this.ui.scrollToSection('home') },
      { id: 'nav-about', label: 'About Me', subtitle: 'Summary, Certifications & Languages', group: 'Navigate', keywords: 'about bio certifications languages', run: () => this.ui.scrollToSection('about') },
      { id: 'nav-edu', label: 'Education', subtitle: 'UoM, IMBS Green Campus, Maliyadeva College', group: 'Navigate', keywords: 'education university moratuwa gpa imbs maliyadeva', run: () => this.ui.scrollToSection('education') },
      { id: 'nav-exp', label: 'Professional Experience', subtitle: 'Agrithmics / Cultive8 · 84+ PRs across 4 ERPs', group: 'Navigate', keywords: 'experience work agrithmics cultive8 lankem slspc ispahani browns erp', run: () => this.ui.scrollToSection('experience') },
      { id: 'nav-proj', label: 'Featured Projects', subtitle: 'AgriLink, GearUp, FitSync Pro, Libréum & more', group: 'Navigate', keywords: 'projects agrilink gearup fitsync libreum gamers portfolio', run: () => this.ui.scrollToSection('projects') },
      { id: 'nav-github', label: 'GitHub Repositories', subtitle: 'Public repos & language stack from @KalanaMW', group: 'Navigate', keywords: 'github code repos open source', run: () => this.ui.scrollToSection('github') },
      { id: 'nav-skills', label: 'Technologies & Tools', subtitle: '.NET, C#, React, SQL Server, RabbitMQ, Docker', group: 'Navigate', keywords: 'skills stack dotnet c# react angular spring boot rabbitmq sql docker', run: () => this.ui.scrollToSection('skills') },
      { id: 'nav-awards', label: 'Honors & Awards', subtitle: 'CodeAréna \'25, MoraXtreme 10.0, CodeRush, Devthon', group: 'Navigate', keywords: 'awards hackathons codearena moraxtreme coderush devthon', run: () => this.ui.scrollToSection('awards') },
      { id: 'nav-act', label: 'Leadership & Activities', subtitle: 'Volunteering, Convocation, Transcript, A/L Results, Karate', group: 'Navigate', keywords: 'activities leadership graduation diploma convocation transcript al results karate', run: () => this.ui.scrollToSection('activities') },
      { id: 'nav-refs', label: 'References & Testimonials', subtitle: 'Agrithmics Leadership & UoM Lecturer Referees', group: 'Navigate', keywords: 'references referees testimonials endorsements shivanka methma roshani agrithmics uom', run: () => this.ui.scrollToSection('references') },
      { id: 'nav-contact', label: 'Socials & Contact', subtitle: 'Send a message or connect on socials', group: 'Navigate', keywords: 'contact message socials whatsapp instagram threads x facebook', run: () => this.ui.scrollToSection('contact') }
    ];

    const socials: SpotlightAction[] = SOCIAL_PROFILES.map(s => ({
      id: `social-${s.id}`,
      label: s.name,
      subtitle: `${s.handle} · ${s.tagline}`,
      group: 'Socials',
      keywords: `social ${s.name.toLowerCase()} ${s.handle.toLowerCase()} ${s.tagline.toLowerCase()}`,
      shortcut: '↗',
      run: () => window.open(s.url, '_blank', 'noopener,noreferrer')
    }));

    this.allActions = [...quick, ...nav, ...socials];
  }

  private filterActions() {
    const q = this.query.trim().toLowerCase();
    this.filteredActions = q
      ? this.allActions.filter(
          a =>
            a.label.toLowerCase().includes(q) ||
            a.subtitle.toLowerCase().includes(q) ||
            a.keywords.toLowerCase().includes(q)
        )
      : [...this.allActions];

    const groupMap = new Map<string, { action: SpotlightAction; flatIndex: number }[]>();
    this.filteredActions.forEach((action, flatIndex) => {
      const list = groupMap.get(action.group) ?? [];
      list.push({ action, flatIndex });
      groupMap.set(action.group, list);
    });

    this.groupedResults = Array.from(groupMap.entries()).map(([name, items]) => ({ name, items }));
  }
}

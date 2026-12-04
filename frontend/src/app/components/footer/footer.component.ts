import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CV_FILENAME, CV_URL, SOCIAL_PROFILES } from '../../data/socials.data';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-top">
          <div class="footer-brand">
            <div class="brand-row">
              <img src="assets/logo.png" alt="KW Logo" class="footer-logo" width="28" height="28" loading="lazy" />
              <span class="brand-title">Kalana Warnakulasooriya</span>
            </div>
            <p class="brand-tagline">Associate Software Engineer · Full-Stack Developer</p>
            <p class="brand-description">
              Engineering reliable enterprise ERP systems and modern full-stack web experiences.
            </p>
            <div class="footer-quick-actions">
              <button type="button" class="footer-pill" (click)="copyEmail()">Copy Email</button>
              <button type="button" class="footer-pill" (click)="openSpotlight()">⌘K Spotlight</button>
            </div>
          </div>

          <div class="footer-cols">
            <div class="footer-col">
              <h4>Navigate</h4>
              <ul>
                <li><a href="#home" (click)="scrollTo('home', $event)">Home</a></li>
                <li><a href="#about" (click)="scrollTo('about', $event)">About</a></li>
                <li><a href="#education" (click)="scrollTo('education', $event)">Education</a></li>
                <li><a href="#experience" (click)="scrollTo('experience', $event)">Experience</a></li>
                <li><a href="#projects" (click)="scrollTo('projects', $event)">Projects</a></li>
                <li><a href="#github" (click)="scrollTo('github', $event)">GitHub Repos</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>More</h4>
              <ul>
                <li><a href="#skills" (click)="scrollTo('skills', $event)">Skills</a></li>
                <li><a href="#awards" (click)="scrollTo('awards', $event)">Awards</a></li>
                <li><a href="#activities" (click)="scrollTo('activities', $event)">Activities</a></li>
                <li><a href="#references" (click)="scrollTo('references', $event)">References</a></li>
                <li><a href="#contact" (click)="scrollTo('contact', $event)">Contact</a></li>
                <li>
                  <a [href]="cvUrl" [attr.download]="cvFilename">Download CV ↓</a>
                </li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Socials</h4>
              <ul>
                <li *ngFor="let s of socials">
                  <a [href]="s.url" target="_blank" rel="noopener noreferrer">
                    {{ s.name }} ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} Kalana Warnakulasooriya. All rights reserved.</p>
          <span class="footer-meta">Kurunegala / Colombo, Sri Lanka</span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      border-top: 1px solid var(--border-color);
      background: linear-gradient(180deg, rgba(var(--code-rgb), 0.015) 0%, var(--glass-bg) 100%);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      padding: 48px 0 36px;
    }

    .footer-container {
      max-width: 1120px;
      margin: 0 auto;
      padding: 0 24px;
    }

    .footer-top {
      display: grid;
      grid-template-columns: 1.2fr 1.8fr;
      gap: 40px;
      padding-bottom: 32px;
      border-bottom: 1px solid var(--border-color);
    }

    .brand-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;
    }

    .footer-logo {
      width: 28px;
      height: 28px;
      border-radius: 7px;
      border: 1px solid var(--border-strong);
    }

    .brand-title {
      font-size: 0.96rem;
      font-weight: 600;
      color: var(--text-heading);
      letter-spacing: -0.015em;
    }

    .brand-tagline {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--accent-code);
      margin: 0 0 10px;
    }

    .brand-description {
      font-size: 0.84rem;
      color: var(--text-secondary);
      max-width: 320px;
      line-height: 1.6;
      margin: 0 0 14px;
    }

    .footer-quick-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .footer-pill {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--text-secondary);
      padding: 5px 11px;
      border-radius: 999px;
      border: 1px solid var(--border-color);
      background: var(--surface-subtle);
      transition: color 0.2s ease, border-color 0.2s ease;
    }

    .footer-pill:hover {
      color: var(--accent-code);
      border-color: rgba(var(--code-rgb), 0.4);
    }

    .footer-cols {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
    }

    .footer-col h4 {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-tertiary);
      margin: 0 0 12px;
    }

    .footer-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .footer-col a {
      font-size: 0.82rem;
      color: var(--text-secondary);
      transition: color 0.2s ease;
    }

    .footer-col a:hover {
      color: var(--accent-code);
    }

    .footer-bottom {
      padding-top: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .footer-bottom p,
    .footer-meta {
      font-size: 0.76rem;
      color: var(--text-tertiary);
      margin: 0;
    }

    .footer-meta {
      font-family: var(--font-mono);
    }

    @media (max-width: 820px) {
      .footer-top {
        grid-template-columns: 1fr;
        gap: 28px;
      }

      .footer-cols {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 520px) {
      .footer-cols {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
  readonly socials = SOCIAL_PROFILES;
  readonly cvUrl = CV_URL;
  readonly cvFilename = CV_FILENAME;

  constructor(private ui: UiService) {}

  copyEmail() {
    this.ui.copyEmail();
  }

  openSpotlight() {
    this.ui.openSpotlight();
  }

  scrollTo(sectionId: string, event: Event) {
    event.preventDefault();
    this.ui.scrollToSection(sectionId);
  }
}

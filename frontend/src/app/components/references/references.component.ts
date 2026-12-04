import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ReferenceItem {
  initials: string;
  name: string;
  role: string;
  organization: string;
  category: string;
  phoneDisplay: string;
  phoneTel: string;
  email: string;
  quote?: string;
}

@Component({
  selector: 'app-references',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="references" class="references-section" aria-labelledby="references-title">
      <div class="container">
        <div class="apple-section-head">
          <span class="apple-eyebrow">Endorsements &amp; Referees</span>
          <h2 id="references-title" class="apple-section-title">
            References &amp; <span class="serif-italic">Testimonials</span>
          </h2>
          <p class="apple-section-subtitle">
            Engineering leadership and academic referees who can speak directly to my work — LinkedIn testimonials coming soon.
          </p>
        </div>

        <article class="mac-window references-window">
          <div class="mac-window-bar">
            <div class="mac-dots" aria-hidden="true">
              <span class="mac-dot red"></span>
              <span class="mac-dot yellow"></span>
              <span class="mac-dot green"></span>
            </div>
            <span class="mac-window-title">references — agrithmics &amp; university of moratuwa</span>
            <span class="ref-count-pill">3 Referees</span>
          </div>

          <div class="references-body">
            <div class="references-grid">
              <article class="ref-card" *ngFor="let ref of references">
                <div class="ref-top">
                  <div class="ref-avatar" aria-hidden="true">{{ ref.initials }}</div>
                  <span class="ref-category">{{ ref.category }}</span>
                </div>

                <div class="ref-identity">
                  <h3>{{ ref.name }}</h3>
                  <p class="ref-role">{{ ref.role }}</p>
                  <p class="ref-org">{{ ref.organization }}</p>
                </div>

                <blockquote class="ref-quote" *ngIf="ref.quote">
                  “{{ ref.quote }}”
                </blockquote>

                <div class="ref-contacts">
                  <a [href]="'mailto:' + ref.email" class="ref-link">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2"/>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                    <span>{{ ref.email }}</span>
                  </a>
                  <a [href]="'tel:' + ref.phoneTel" class="ref-link">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <span>{{ ref.phoneDisplay }}</span>
                  </a>
                </div>
              </article>
            </div>

            <!-- LinkedIn Testimonials Coming Soon Bar -->
            <div class="testimonials-banner">
              <div class="banner-copy">
                <span class="banner-status">
                  <span class="status-dot" aria-hidden="true"></span>
                  LinkedIn Testimonials
                </span>
                <p>Written recommendations from managers, teammates, and mentors are being gathered on LinkedIn and will appear here soon.</p>
              </div>
              <a
                href="https://www.linkedin.com/in/kalana-madhumalka-19b787334/details/recommendations/"
                target="_blank"
                rel="noopener noreferrer"
                class="banner-link"
              >
                View on LinkedIn ↗
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }

    .references-section {
      padding: 40px 0 88px;
      scroll-margin-top: 72px;
    }

    .ref-count-pill {
      font-family: var(--font-mono);
      font-size: 0.66rem;
      color: var(--accent-code);
      padding: 3px 9px;
      border-radius: 999px;
      border: 1px solid rgba(var(--code-rgb), 0.3);
      background: rgba(var(--code-rgb), 0.08);
      white-space: nowrap;
    }

    .references-body {
      padding: 28px 32px 30px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .references-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }

    .ref-card {
      padding: 20px;
      border-radius: 16px;
      background: var(--surface-subtle);
      border: 1px solid var(--border-color);
      box-shadow: var(--specular-top);
      display: flex;
      flex-direction: column;
      gap: 14px;
      transition: border-color 0.22s ease, transform 0.25s var(--ease-apple), background-color 0.22s ease;
    }

    .ref-card:hover {
      border-color: rgba(var(--code-rgb), 0.42);
      background: var(--card-bg-hover);
      transform: translateY(-3px);
    }

    .ref-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .ref-avatar {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: rgba(var(--code-rgb), 0.1);
      border: 1px solid rgba(var(--code-rgb), 0.32);
      color: var(--accent-code);
      font-family: var(--font-mono);
      font-size: 0.85rem;
      font-weight: 600;
      display: grid;
      place-items: center;
      letter-spacing: 0.02em;
    }

    .ref-category {
      font-family: var(--font-mono);
      font-size: 0.64rem;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: var(--text-tertiary);
      padding: 3px 9px;
      border-radius: 999px;
      border: 1px solid var(--border-color);
      background: var(--card-bg);
    }

    .ref-identity {
      display: flex;
      flex-direction: column;
      gap: 3px;
      flex: 1;
    }

    .ref-identity h3 {
      font-size: 1rem;
      color: var(--text-heading);
      margin: 0;
      line-height: 1.3;
    }

    .ref-role {
      font-size: 0.82rem;
      font-weight: 500;
      color: var(--accent-code);
      margin: 0;
      line-height: 1.4;
    }

    .ref-org {
      font-size: 0.8rem;
      color: var(--text-secondary);
      margin: 0;
    }

    .ref-quote {
      margin: 0;
      padding: 12px 14px;
      border-left: 2px solid var(--accent-code);
      border-radius: 8px;
      background: var(--card-bg);
      font-size: 0.82rem;
      font-style: italic;
      color: var(--text-secondary);
      line-height: 1.55;
    }

    .ref-contacts {
      display: flex;
      flex-direction: column;
      gap: 7px;
      padding-top: 12px;
      border-top: 1px solid var(--border-color);
    }

    .ref-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--text-secondary);
      word-break: break-all;
      transition: color 0.2s ease;
    }

    .ref-link svg {
      flex-shrink: 0;
      color: var(--text-tertiary);
      transition: color 0.2s ease;
    }

    .ref-link:hover,
    .ref-link:hover svg {
      color: var(--accent-code);
    }

    /* Testimonials Coming Soon Bar */
    .testimonials-banner {
      padding: 16px 20px;
      border-radius: 14px;
      background: radial-gradient(circle at 0% 50%, rgba(var(--code-rgb), 0.08), transparent 55%), var(--surface-subtle);
      border: 1px dashed rgba(var(--code-rgb), 0.28);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .banner-copy {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }

    .banner-status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-family: var(--font-mono);
      font-size: 0.7rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent-code);
    }

    .status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent-code);
      box-shadow: 0 0 8px rgba(var(--code-rgb), 0.85);
    }

    .banner-copy p {
      font-size: 0.82rem;
      color: var(--text-secondary);
      margin: 0;
      line-height: 1.5;
    }

    .banner-link {
      font-family: var(--font-mono);
      font-size: 0.74rem;
      font-weight: 500;
      color: var(--text-heading);
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid rgba(var(--code-rgb), 0.36);
      background: var(--surface-pill);
      white-space: nowrap;
      transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s var(--ease-apple);
    }

    .banner-link:hover {
      color: var(--accent-code);
      border-color: var(--accent-code);
      transform: translateY(-1px);
    }

    @media (max-width: 960px) {
      .references-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 640px) {
      .references-section {
        padding: 32px 0 64px;
      }

      .references-body {
        padding: 20px 16px;
      }
    }
  `]
})
export class ReferencesComponent {
  readonly references: ReferenceItem[] = [
    {
      initials: 'SP',
      name: 'Mr. U L Shivanka Perera',
      role: 'Head of Engineering',
      organization: 'Agrithmics (Pvt) Ltd',
      category: 'Industry · Engineering',
      phoneDisplay: '+94 78 349 4328',
      phoneTel: '+94783494328',
      email: 'shivanka.perera@gmail.com'
    },
    {
      initials: 'MM',
      name: 'Ms. Methma Mannage',
      role: 'Project Manager',
      organization: 'Agrithmics (Pvt) Ltd',
      category: 'Industry · Delivery',
      phoneDisplay: '+94 70 456 6686',
      phoneTel: '+94704566686',
      email: 'methmamannage99@gmail.com'
    },
    {
      initials: 'RW',
      name: 'Mrs. Roshani Wijesuriya',
      role: 'Lecturer, Department of IT',
      organization: 'University of Moratuwa',
      category: 'Academic · UoM',
      phoneDisplay: '+94 71 988 2759',
      phoneTel: '+94719882759',
      email: 'wijesuriyar@uom.lk'
    }
  ];
}

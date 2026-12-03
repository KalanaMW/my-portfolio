import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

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
          </div>

          <div class="footer-cols">
            <div class="footer-col">
              <h4>Navigate</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#education">Education</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#projects">Projects</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>More</h4>
              <ul>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#awards">Awards</a></li>
                <li><a href="#activities">Activities</a></li>
                <li><a href="#contact">Contact</a></li>
                <li>
                  <a href="assets/cv/Kalana_Warnakulasooriya_CV.pdf?v=202612" download="Kalana_Warnakulasooriya_CV.pdf">
                    Download CV ↓
                  </a>
                </li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Connect</h4>
              <ul>
                <li><a href="mailto:kalanam890@gmail.com">kalanam890&#64;gmail.com</a></li>
                <li>
                  <a href="https://www.linkedin.com/in/kalana-madhumalka-19b787334" target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a href="https://github.com/KalanaMW" target="_blank" rel="noopener noreferrer">
                    GitHub ↗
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
      background: var(--bg-secondary);
      padding: 48px 0 28px;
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
      color: var(--text-tertiary);
      margin: 0 0 10px;
    }

    .brand-description {
      font-size: 0.84rem;
      color: var(--text-secondary);
      max-width: 320px;
      line-height: 1.6;
      margin: 0;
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
      gap: 8px;
    }

    .footer-col a {
      font-size: 0.82rem;
      color: var(--text-secondary);
      transition: color 0.2s ease;
    }

    .footer-col a:hover {
      color: var(--text-heading);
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
  currentYear = new Date().getFullYear();
}

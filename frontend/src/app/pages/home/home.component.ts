import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { ContactService } from '../../services/contact.service';
import { ContactMessage } from '../../models/contact-message.model';
import { ProfessionalExperienceComponent } from '../../components/professional-experience/professional-experience.component';
import { GitHubActivityComponent } from '../../components/github-activity/github-activity.component';
import { ReferencesComponent } from '../../components/references/references.component';
import { GitHubRepo, GitHubService } from '../../services/github.service';
import { UiService } from '../../services/ui.service';
import { SOCIAL_PROFILES, SocialProfile } from '../../data/socials.data';

interface SkillGroup {
  title: string;
  tag: string;
  items: string[];
}

interface LightboxPhoto {
  src: string;
  title: string;
  caption: string;
  category: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, ProfessionalExperienceComponent, GitHubActivityComponent, ReferencesComponent],
  animations: [
    trigger('slideDown', [
      state('collapsed', style({
        height: '0',
        opacity: '0',
        overflow: 'hidden',
        marginTop: '0'
      })),
      state('expanded', style({
        height: '*',
        opacity: '1',
        overflow: 'visible',
        marginTop: '12px'
      })),
      transition('collapsed <=> expanded', animate('260ms cubic-bezier(0.22, 1, 0.36, 1)'))
    ])
  ],
  template: `
    <div class="home-container">
      <!-- Hero Section: macOS Frosted Window Stage -->
      <section id="home" class="hero">
        <div class="container hero-shell">
          <div class="mac-window hero-window">
            <div class="mac-window-bar">
              <div class="mac-dots" aria-hidden="true">
                <span class="mac-dot red"></span>
                <span class="mac-dot yellow"></span>
                <span class="mac-dot green"></span>
              </div>
              <div class="mac-address-pill" aria-label="Portfolio URL">
                <svg class="lock-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2"/>
                  <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
                </svg>
                <span>kalanamw.vercel.app</span>
              </div>
              <span class="mac-window-plus" aria-hidden="true">+</span>
            </div>

            <div class="hero-window-body">
              <div class="hero-status-row">
                <span class="status-pill">
                  <span class="status-dot" aria-hidden="true"></span>
                  Associate Software Engineer · Full-Stack Developer
                </span>
                <span class="hero-location-chip">Kurunegala / Colombo, Sri Lanka</span>
              </div>

              <div class="hero-split">
                <!-- Left: Monumental Typography, Bio, CTAs & Metrics -->
                <div class="hero-main-col">
                  <h1 class="hero-headline">
                    I engineer enterprise<br />
                    systems &amp; <span class="serif-italic hero-serif">experiences.</span>
                  </h1>

                  <div class="hero-intro">
                    <p class="bio-lead">
                      <span class="code-accent">Engineer</span> at Agrithmics (Cultive8).
                    </p>
                    <p class="bio-sub">
                      Final-year IT &amp; Management undergraduate at University of Moratuwa,
                      building full-stack ERP platforms with React, ASP.NET Core, RabbitMQ, and SQL Server.
                    </p>
                  </div>

                  <div class="hero-buttons">
                    <a
                      href="assets/cv/Kalana_Warnakulasooriya_CV.pdf?v=202612"
                      download="Kalana_Warnakulasooriya_CV.pdf"
                      class="btn btn-primary"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                      </svg>
                      <span>Download CV</span>
                    </a>
                    <a href="#projects" class="btn btn-glass" (click)="scrollTo('projects', $event)">
                      <span>View Projects</span>
                      <span aria-hidden="true">→</span>
                    </a>
                    <a href="#contact" class="btn btn-ghost" (click)="scrollTo('contact', $event)">
                      <span>Get in Touch</span>
                    </a>
                  </div>

                  <div class="hero-metrics" aria-label="Career highlights">
                    <button type="button" class="metric-chip" (click)="scrollTo('experience')">
                      <strong>84+</strong>
                      <span>Merged PRs</span>
                    </button>
                    <button type="button" class="metric-chip" (click)="scrollTo('experience')">
                      <strong>4</strong>
                      <span>Enterprise ERPs</span>
                    </button>
                    <button type="button" class="metric-chip" (click)="scrollTo('awards')">
                      <strong>4</strong>
                      <span>National Awards</span>
                    </button>
                  </div>
                </div>

                <!-- Right: Prominent Large Studio Portrait Card -->
                <div class="hero-portrait-col">
                  <div class="hero-portrait-card">
                    <div class="portrait-frame">
                      <img
                        src="assets/profile.png"
                        alt="Kalana Warnakulasooriya"
                        class="hero-portrait-img"
                        width="760"
                        height="1019"
                      />
                    </div>
                    <div class="portrait-footer">
                      <span class="portrait-name">Kalana Warnakulasooriya</span>
                      <div class="bio-links">
                        <a href="https://github.com/KalanaMW" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                        <a href="https://www.linkedin.com/in/kalana-madhumalka-19b787334" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                        <a href="mailto:kalanam890@gmail.com">Email ↗</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                class="hero-scroll-cue"
                (click)="scrollTo('about')"
                aria-label="Scroll to About section"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <polyline points="19 12 12 19 5 12"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- About Summary -->
      <section id="about" class="section">
        <div class="container">
          <div class="apple-section-head">
            <span class="apple-eyebrow">Overview</span>
            <h2 class="apple-section-title">About <span class="serif-italic">Me</span></h2>
            <p class="apple-section-subtitle">
              Full-stack enterprise engineering combined with hands-on client deployments and leadership.
            </p>
          </div>

          <div class="about-bento">
            <div class="bento-card about-narrative">
              <p class="about-lead">
                I'm an <span class="code-accent">Associate Software Engineer</span> at Agrithmics (Cultive8) and a final-year IT &amp; Management undergraduate at the University of Moratuwa with 10+ months of enterprise ERP development experience.
              </p>
              <p class="about-body">
                Across 84 merged pull requests on four ERP platforms, my primary work centers on engineering full-stack modules for the Lankem Enterprise Resource Planning system using React, ASP.NET Core, Clean Architecture, RabbitMQ, Dapper, and SQL Server. I also handle on-site field deployments and user training across plantation estates (SLSPC), alongside contributing to production (Ispahani) and reporting (Browns Agri) systems.
              </p>
            </div>

            <div class="bento-card about-feature">
              <div class="bento-media">
                <img src="assets/focus-areas.png" alt="Focus Areas" class="media-focus" loading="lazy" />
              </div>
              <div class="bento-copy">
                <span class="card-kicker">Core Focus</span>
                <h3>Focus Areas</h3>
                <p>Enterprise ERP Architecture, .NET &amp; Dapper, React Frontends, RabbitMQ Messaging, SQL Engineering, and On-Site Field Rollouts.</p>
              </div>
            </div>

            <div class="bento-card about-feature">
              <div class="bento-media">
                <img src="assets/Soft Skills.png" alt="Key Strengths" class="media-strengths" loading="lazy" />
              </div>
              <div class="bento-copy">
                <span class="card-kicker">Collaboration</span>
                <h3>Key Strengths</h3>
                <p>Team Leadership, Production Debugging, Regression Testing, Client Communication, and Continuous Learning.</p>
              </div>
            </div>

            <div class="bento-card about-meta-strip">
              <div class="meta-block">
                <span class="card-kicker">Certifications</span>
                <div class="chip-row">
                  <span class="pill-tag">Docker Basics Unleashed</span>
                  <span class="pill-tag">Front End Development – HTML</span>
                  <span class="pill-tag">Start Writing Prompts like a Pro</span>
                </div>
              </div>
              <div class="meta-divider" aria-hidden="true"></div>
              <div class="meta-block">
                <span class="card-kicker">Languages</span>
                <div class="chip-row">
                  <span class="pill-tag">Sinhala · Native</span>
                  <span class="pill-tag">English · Professional</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Education Section -->
      <section id="education" class="section">
        <div class="container">
          <div class="apple-section-head">
            <span class="apple-eyebrow">Academic Background</span>
            <h2 class="apple-section-title">Edu<span class="serif-italic">cation</span></h2>
            <p class="apple-section-subtitle">
              Blending software engineering, systems architecture, and business management.
            </p>
          </div>

          <div class="edu-list">
            <article class="edu-card">
              <div class="edu-logo-box">
                <img src="assets/uom-logo.png" alt="University of Moratuwa" loading="lazy" />
              </div>
              <div class="edu-body">
                <div class="edu-top">
                  <h3>B.Sc. (Hons.) in Information Technology &amp; Management</h3>
                  <span class="mono-date">2023 – 2027 (Expected)</span>
                </div>
                <p class="edu-inst">University of Moratuwa · Final-year undergraduate</p>
                <div class="edu-tags">
                  <span class="pill-tag accent">GPA 3.46 / 4.00</span>
                </div>
              </div>
            </article>

            <article class="edu-card">
              <div class="edu-logo-box">
                <img src="assets/imbs-logo.png" alt="IMBS Green Campus" loading="lazy" />
              </div>
              <div class="edu-body">
                <div class="edu-top">
                  <h3>Higher Diploma in Business Management</h3>
                  <span class="mono-date">Mar 2026 – Mar 2027</span>
                </div>
                <p class="edu-inst">IMBS Green Campus, Sri Lanka</p>
                <p class="edu-note">Advancing leadership and management foundations alongside engineering practice.</p>
              </div>
            </article>

            <article class="edu-card">
              <div class="edu-logo-box">
                <img src="assets/imbs-logo.png" alt="IMBS Green Campus" loading="lazy" />
              </div>
              <div class="edu-body">
                <div class="edu-top">
                  <h3>Diploma in Business Management</h3>
                  <span class="mono-date">Nov 2024 – Dec 2025</span>
                </div>
                <p class="edu-inst">IMBS Green Campus, Sri Lanka · 20th Convocation</p>
                <div class="edu-tags">
                  <span class="pill-tag accent">Merit Pass · GPA 3.89 / 4.00</span>
                </div>
              </div>
            </article>

            <article class="edu-card">
              <div class="edu-logo-box">
                <img src="assets/maliyadeva-logo.png" alt="Maliyadeva College" loading="lazy" />
              </div>
              <div class="edu-body">
                <div class="edu-top">
                  <h3>Maliyadeva College, Kurunegala</h3>
                  <span class="mono-date">2012 – 2022</span>
                </div>
                <p class="edu-inst">G.C.E. A/L 2021 (2022) · Physical Science Stream</p>
                <div class="edu-tags">
                  <span class="pill-tag accent">Z-Score 1.3533</span>
                  <span class="pill-tag">District Rank 298</span>
                  <span class="pill-tag">Island Rank 3840</span>
                </div>
                <p class="edu-note edu-note-spaced">A/L: Chemistry (B), Physics (B), Combined Maths (C) · O/L: 7 As, 2 Bs (English Medium)</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Professional Experience -->
      <app-professional-experience></app-professional-experience>

      <!-- Featured Projects -->
      <section id="projects" class="section">
        <div class="container">
          <div class="apple-section-head">
            <span class="apple-eyebrow">Selected Work</span>
            <h2 class="apple-section-title">Featured <span class="serif-italic">Projects</span></h2>
            <p class="apple-section-subtitle">
              Full-stack platforms, microservices architectures, and web applications built end-to-end.
            </p>
          </div>

          <div class="projects-grid">
            <article class="project-card">
              <div class="project-chrome">
                <span class="mini-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                <span class="project-status">Completed</span>
              </div>
              <div class="project-media">
                <img src="assets/Agrilink-lanka project.png" alt="AgriLink Lanka" loading="lazy" />
              </div>
              <div class="project-content">
                <div class="project-head">
                  <h3>AgriLink Lanka</h3>
                  <span class="mono-date">Jul 2025 – Jul 2026</span>
                </div>
                <p class="project-desc">
                  B2B agricultural export marketplace connecting Sri Lankan farmers with global exporters, featuring role-based access for administrators, farmers, and exporters.
                </p>
                <div class="chip-row">
                  <span class="pill-tag">Next.js</span>
                  <span class="pill-tag">ASP.NET Core</span>
                  <span class="pill-tag">PostgreSQL</span>
                  <span class="pill-tag">Stripe</span>
                  <span class="pill-tag">TypeScript</span>
                </div>
                <div class="project-links" *ngIf="projectLinks['agrilink'] as link">
                  <a [href]="link.repo" target="_blank" rel="noopener noreferrer" class="proj-link">GitHub ↗</a>
                  <a *ngIf="link.live" [href]="link.live" target="_blank" rel="noopener noreferrer" class="proj-link live">Live Demo ↗</a>
                </div>
              </div>
            </article>

            <article class="project-card">
              <div class="project-chrome">
                <span class="mini-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                <span class="project-status">Completed</span>
              </div>
              <div class="project-media">
                <img src="assets/Gearup project.png" alt="GearUp Automobile Service Management System" loading="lazy" />
              </div>
              <div class="project-content">
                <div class="project-head">
                  <h3>GearUp — Automobile Service Management</h3>
                  <span class="mono-date">Aug – Nov 2025</span>
                </div>
                <p class="project-desc">
                  Microservices platform for vehicle service booking and tracking. Implemented Customer &amp; Vehicle microservices, REST APIs, database migrations, and event-driven workflows.
                </p>
                <div class="chip-row">
                  <span class="pill-tag">Next.js</span>
                  <span class="pill-tag">TypeScript</span>
                  <span class="pill-tag">Spring Boot</span>
                  <span class="pill-tag">PostgreSQL</span>
                  <span class="pill-tag">RabbitMQ</span>
                  <span class="pill-tag">Docker</span>
                  <span class="pill-tag">Flyway</span>
                </div>
                <div class="project-links" *ngIf="projectLinks['gearup'] as link">
                  <a [href]="link.repo" target="_blank" rel="noopener noreferrer" class="proj-link">GitHub ↗</a>
                  <a *ngIf="link.live" [href]="link.live" target="_blank" rel="noopener noreferrer" class="proj-link live">Live Demo ↗</a>
                </div>
              </div>
            </article>

            <article class="project-card">
              <div class="project-chrome">
                <span class="mini-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                <span class="project-status">Team Leader</span>
              </div>
              <div class="project-media">
                <img src="assets/Fitsync project.png" alt="FitSync Pro" loading="lazy" />
              </div>
              <div class="project-content">
                <div class="project-head">
                  <h3>FitSync Pro</h3>
                  <span class="mono-date">Jul 2024 – Jul 2025</span>
                </div>
                <p class="project-desc">
                  Led a trainer reservation project for Codezela Technologies; implemented Stripe payments, purchase history, and the landing page experience.
                </p>
                <div class="chip-row">
                  <span class="pill-tag">Next.js</span>
                  <span class="pill-tag">TypeScript</span>
                  <span class="pill-tag">Node.js</span>
                  <span class="pill-tag">MongoDB</span>
                  <span class="pill-tag">Stripe</span>
                </div>
                <div class="project-links" *ngIf="projectLinks['fitsync'] as link">
                  <a [href]="link.repo" target="_blank" rel="noopener noreferrer" class="proj-link">GitHub ↗</a>
                  <a *ngIf="link.live" [href]="link.live" target="_blank" rel="noopener noreferrer" class="proj-link live">Live Demo ↗</a>
                </div>
              </div>
            </article>

            <ng-container *ngIf="showMoreProjects">
              <article class="project-card">
                <div class="project-chrome">
                  <span class="mini-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                  <span class="project-status">Completed</span>
                </div>
                <div class="project-media carousel-media">
                  <div class="carousel-track" [style.transform]="'translateX(-' + (carouselIndices['libreum'] || 0) * 100 + '%)'">
                    <img src="assets/Libreum_1.png" alt="Libréum view 1" loading="lazy" />
                    <img src="assets/Libreum_2.png" alt="Libréum view 2" loading="lazy" />
                    <img src="assets/Libreum_3.png" alt="Libréum view 3" loading="lazy" />
                  </div>
                  <button
                    type="button"
                    class="carousel-btn prev"
                    (click)="previousImage('libreum')"
                    [disabled]="(carouselIndices['libreum'] || 0) === 0"
                    aria-label="Previous Libréum screenshot"
                  >‹</button>
                  <button
                    type="button"
                    class="carousel-btn next"
                    (click)="nextImage('libreum', 3)"
                    [disabled]="(carouselIndices['libreum'] || 0) === 2"
                    aria-label="Next Libréum screenshot"
                  >›</button>
                  <div class="carousel-dots">
                    <button
                      type="button"
                      *ngFor="let i of [0, 1, 2]"
                      class="c-dot"
                      [class.active]="(carouselIndices['libreum'] || 0) === i"
                      (click)="goToImage('libreum', i)"
                      [attr.aria-label]="'Slide ' + (i + 1)"
                    ></button>
                  </div>
                </div>
                <div class="project-content">
                  <div class="project-head">
                    <h3>Libréum — Library Management</h3>
                    <span class="mono-date">Dec 2025</span>
                  </div>
                  <p class="project-desc">
                    Built JWT authentication, protected routes, searchable records, and ownership-based CRUD operations with interactive Swagger documentation.
                  </p>
                  <div class="chip-row">
                    <span class="pill-tag">React</span>
                    <span class="pill-tag">TypeScript</span>
                    <span class="pill-tag">ASP.NET Core</span>
                    <span class="pill-tag">EF Core</span>
                    <span class="pill-tag">SQLite</span>
                    <span class="pill-tag">Swagger</span>
                  </div>
                  <div class="project-links" *ngIf="projectLinks['libreum'] as link">
                    <a [href]="link.repo" target="_blank" rel="noopener noreferrer" class="proj-link">GitHub ↗</a>
                    <a *ngIf="link.live" [href]="link.live" target="_blank" rel="noopener noreferrer" class="proj-link live">Live Demo ↗</a>
                  </div>
                </div>
              </article>

              <article class="project-card">
                <div class="project-chrome">
                  <span class="mini-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                  <span class="project-status">Maintained</span>
                </div>
                <div class="project-media">
                  <img src="assets/portfolio web app.png" alt="Portfolio Web App" loading="lazy" />
                </div>
                <div class="project-content">
                  <div class="project-head">
                    <h3>Portfolio Web App</h3>
                    <span class="mono-date">Sep – Nov 2025</span>
                  </div>
                  <p class="project-desc">
                    Personal portfolio web application showcasing enterprise ERP work, academic projects, awards, education, and technical skills with serverless contact delivery.
                  </p>
                  <div class="chip-row">
                    <span class="pill-tag">Angular</span>
                    <span class="pill-tag">TypeScript</span>
                    <span class="pill-tag">SCSS</span>
                    <span class="pill-tag">Vercel Functions</span>
                  </div>
                  <div class="project-links">
                    <a href="https://github.com/KalanaMW/my-portfolio" target="_blank" rel="noopener noreferrer" class="proj-link">GitHub ↗</a>
                    <a href="https://kalanamw.vercel.app" target="_blank" rel="noopener noreferrer" class="proj-link live">Live ↗</a>
                  </div>
                </div>
              </article>

              <article class="project-card">
                <div class="project-chrome">
                  <span class="mini-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                  <span class="project-status">Completed</span>
                </div>
                <div class="project-media">
                  <img src="assets/Gamershub project.jpeg" alt="Gamers Hub" loading="lazy" />
                </div>
                <div class="project-content">
                  <div class="project-head">
                    <h3>Gamers_Hub</h3>
                    <span class="mono-date">Nov 2024 – Jan 2025</span>
                  </div>
                  <p class="project-desc">
                    Gaming news and entertainment platform with public browsing, authenticated user features, dynamic dashboards, and admin functionality.
                  </p>
                  <div class="chip-row">
                    <span class="pill-tag">Laravel</span>
                    <span class="pill-tag">PHP</span>
                    <span class="pill-tag">React</span>
                    <span class="pill-tag">Inertia.js</span>
                    <span class="pill-tag">Tailwind CSS</span>
                  </div>
                  <div class="project-links" *ngIf="projectLinks['gamershub'] as link">
                    <a [href]="link.repo" target="_blank" rel="noopener noreferrer" class="proj-link">GitHub ↗</a>
                    <a *ngIf="link.live" [href]="link.live" target="_blank" rel="noopener noreferrer" class="proj-link live">Live Demo ↗</a>
                  </div>
                </div>
              </article>

              <article class="project-card">
                <div class="project-chrome">
                  <span class="mini-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                  <span class="project-status">Hardware</span>
                </div>
                <div class="project-media">
                  <img src="assets/Informative posture corrector.jpg" alt="Informative Posture Corrector" loading="lazy" />
                </div>
                <div class="project-content">
                  <div class="project-head">
                    <h3>Informative Posture Corrector</h3>
                    <span class="mono-date">2024</span>
                  </div>
                  <p class="project-desc">
                    Real-time posture correction wearable built with MPU6050 and flex sensors, programmed in Arduino C++ to deliver tactile vibration feedback.
                  </p>
                  <div class="chip-row">
                    <span class="pill-tag">Arduino C++</span>
                    <span class="pill-tag">MPU 6050</span>
                    <span class="pill-tag">Embedded Systems</span>
                  </div>
                </div>
              </article>
            </ng-container>
          </div>

          <div class="section-footer">
            <button
              type="button"
              class="btn btn-glass"
              (click)="toggleProjects()"
              [attr.aria-expanded]="showMoreProjects"
            >
              <span>{{ showMoreProjects ? 'Show fewer projects' : 'View all 7 projects' }}</span>
              <span aria-hidden="true">{{ showMoreProjects ? '↑' : '↓' }}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Live GitHub Activity -->
      <app-github-activity></app-github-activity>

      <!-- Technologies & Tools -->
      <section id="skills" class="section">
        <div class="container">
          <div class="apple-section-head">
            <span class="apple-eyebrow">Tech Stack</span>
            <h2 class="apple-section-title">Technologies &amp; <span class="serif-italic">Tools</span></h2>
            <p class="apple-section-subtitle">
              Production-tested stack across enterprise .NET backends, modern TypeScript frontends, SQL engineering, and DevOps.
            </p>
          </div>

          <div class="skills-bento">
            <article class="bento-card skill-group" *ngFor="let group of skillGroups">
              <div class="skill-group-head">
                <span class="card-kicker">{{ group.tag }}</span>
                <h3>{{ group.title }}</h3>
              </div>
              <div class="chip-row">
                <span class="pill-tag" *ngFor="let item of group.items">{{ item }}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Awards Section -->
      <section id="awards" class="section">
        <div class="container">
          <div class="apple-section-head">
            <span class="apple-eyebrow">Recognition</span>
            <h2 class="apple-section-title">Honors &amp; <span class="serif-italic">Awards</span></h2>
            <p class="apple-section-subtitle">
              Competitive programming and university hackathon achievements across Sri Lanka. Click any image to view full size.
            </p>
          </div>

          <div class="awards-grid">
            <article class="award-card">
              <button
                type="button"
                class="award-media"
                (click)="openLightbox('assets/CodeArena.jpg', 'CodeAréna \\'25 — 1st Runner-up', 'IET KDU · Team Terminus-Nexus among 50+ university teams (Oct 2025).', 'Award')"
                aria-label="Enlarge CodeAréna '25 photo"
              >
                <img src="assets/CodeArena.jpg" alt="CodeAréna '25" class="award-img-codearena" loading="lazy" />
                <span class="zoom-chip" aria-hidden="true">↗</span>
              </button>
              <div class="award-body">
                <div class="award-top">
                  <span class="award-rank">1st Runner-up</span>
                  <span class="mono-date">Oct 2025</span>
                </div>
                <h3>CodeAréna '25</h3>
                <p>IET KDU · Led team Terminus-Nexus among 50+ university teams in full-stack software development.</p>
              </div>
            </article>

            <article class="award-card">
              <button
                type="button"
                class="award-media award-media-contain"
                (click)="openLightbox('assets/MoraXtreme_10.jpg', 'MoraXtreme 10.0 — Finalist', 'IEEE University of Moratuwa · Team NEXUS_TERMINUS selected among top finalists (Oct 2025).', 'Award')"
                aria-label="Enlarge MoraXtreme 10.0 Finalists poster"
              >
                <img src="assets/MoraXtreme_10.jpg" alt="MoraXtreme 10.0 Finalists Poster" loading="lazy" />
                <span class="zoom-chip" aria-hidden="true">↗</span>
              </button>
              <div class="award-body">
                <div class="award-top">
                  <span class="award-rank">Finalist</span>
                  <span class="mono-date">Oct 2025</span>
                </div>
                <h3>MoraXtreme 10.0</h3>
                <p>IEEE UoM · Led team NEXUS_TERMINUS to the Grand Finale in one of Sri Lanka's premier algorithmic coding competitions.</p>
              </div>
            </article>

            <article class="award-card">
              <button
                type="button"
                class="award-media"
                (click)="openLightbox('assets/Coderush 2024.JPG', 'CodeRush 2024 — 1st Runner-up', 'INTECS · Competitive algorithmic programming award ceremony.', 'Award')"
                aria-label="Enlarge CodeRush 2024 photo"
              >
                <img src="assets/Coderush 2024.JPG" alt="CodeRush 2024" class="award-img-coderush" loading="lazy" />
                <span class="zoom-chip" aria-hidden="true">↗</span>
              </button>
              <div class="award-body">
                <div class="award-top">
                  <span class="award-rank">1st Runner-up</span>
                  <span class="mono-date">2024</span>
                </div>
                <h3>CodeRush 2024</h3>
                <p>INTECS · Competitive algorithmic programming challenge demonstrating speed and problem-solving precision.</p>
              </div>
            </article>

            <article class="award-card">
              <button
                type="button"
                class="award-media award-media-contain"
                (click)="openLightbox('assets/Devthon 2.0.jpg', 'Devthon 2.0 — 2nd Runner-up', 'Rotaract · Third Place certificate awarded to Team X Force (Apr 2025).', 'Award')"
                aria-label="Enlarge Devthon 2.0 certificate"
              >
                <img src="assets/Devthon 2.0.jpg" alt="Devthon 2.0 Certificate" loading="lazy" />
                <span class="zoom-chip" aria-hidden="true">↗</span>
              </button>
              <div class="award-body">
                <div class="award-top">
                  <span class="award-rank">2nd Runner-up</span>
                  <span class="mono-date">Apr 2025</span>
                </div>
                <h3>Devthon 2.0</h3>
                <p>Rotaract · Hackathon focused on innovative architecture, product design, and rapid prototyping.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Activities Section: Fixed-Height Scrollable macOS Columns -->
      <section id="activities" class="section">
        <div class="container">
          <div class="apple-section-head">
            <span class="apple-eyebrow">Community &amp; Milestones</span>
            <h2 class="apple-section-title">Leadership &amp; <span class="serif-italic">Activities</span></h2>
            <p class="apple-section-subtitle">
              Scroll inside each panel to explore volunteering, convocation &amp; exam records, and martial arts milestones.
            </p>
          </div>

          <div class="activities-grid">
            <!-- Column 1: Volunteering & Community Service -->
            <div class="bento-card activity-group">
              <div class="activity-group-head">
                <div>
                  <span class="card-kicker">Volunteering</span>
                  <h3>Community &amp; Industry</h3>
                </div>
                <span class="scroll-hint" aria-hidden="true">Scroll ↕</span>
              </div>

              <div class="activity-scroll-area">
                <div class="accordion-list">
                  <div class="accordion-item" [class.expanded]="expandedItems['coordinator']">
                    <button type="button" class="accordion-trigger" (click)="toggleItem('coordinator')">
                      <img src="assets/uom-logo.png" alt="UoM Logo" class="org-thumb" loading="lazy" />
                      <span class="accordion-meta">
                        <strong>Company Coordinator</strong>
                        <span>Faculty of IT Career Fair 2025 · UoM</span>
                      </span>
                      <span class="chevron" aria-hidden="true">⌄</span>
                    </button>
                    <div class="accordion-body" [@slideDown]="expandedItems['coordinator'] ? 'expanded' : 'collapsed'">
                      <p>Represented Axinom as Company Coordinator, connecting emerging tech talent with industry engineers and supporting career fair operations.</p>
                      <img
                        src="assets/volunteering company coordinator for axinom at career fare .jpeg"
                        alt="Axinom Career Fair Coordinator"
                        class="activity-thumb"
                        loading="lazy"
                        (click)="openLightbox('assets/volunteering company coordinator for axinom at career fare .jpeg', 'Company Coordinator — Axinom', 'Faculty of IT Career Fair 2025, University of Moratuwa.', 'Volunteering')"
                      />
                    </div>
                  </div>

                  <div class="accordion-item" [class.expanded]="expandedItems['csr']">
                    <button type="button" class="accordion-trigger" (click)="toggleItem('csr')">
                      <img src="assets/imbs-logo.png" alt="IMBS Logo" class="org-thumb" loading="lazy" />
                      <span class="accordion-meta">
                        <strong>CSR Project Team Lead</strong>
                        <span>IMBS Green Campus · Virtusa CSR</span>
                      </span>
                      <span class="chevron" aria-hidden="true">⌄</span>
                    </button>
                    <div class="accordion-body" [@slideDown]="expandedItems['csr'] ? 'expanded' : 'collapsed'">
                      <p>"Empowering the Future – One Child at a Time": Led school donations, tree planting, and an IoT workshop with Gavesha.space, and participated in a CSR initiative with Virtusa.</p>
                      <div class="mini-carousel">
                        <div class="carousel-track" [style.transform]="'translateX(-' + (carouselIndices['csr'] * 100) + '%)'">
                          <img src="assets/Volunteering imbs csr image 1.jpeg" alt="IMBS CSR Project 1" loading="lazy" (click)="openLightbox('assets/Volunteering imbs csr image 1.jpeg', 'IMBS CSR Initiative (1/3)', 'School donations, tree planting, and IoT workshop.', 'Volunteering')" />
                          <img src="assets/Volunteering imbs csr image 2.jpeg" alt="IMBS CSR Project 2" loading="lazy" (click)="openLightbox('assets/Volunteering imbs csr image 2.jpeg', 'IMBS CSR Initiative (2/3)', 'Student outreach and community service program.', 'Volunteering')" />
                          <img src="assets/Volunteering imbs csr image 3.jpg" alt="IMBS CSR Project 3" loading="lazy" (click)="openLightbox('assets/Volunteering imbs csr image 3.jpg', 'IMBS CSR Initiative (3/3)', 'Hands-on IoT workshop with Gavesha.space.', 'Volunteering')" />
                        </div>
                        <button type="button" class="carousel-btn prev" (click)="previousImage('csr')" *ngIf="carouselIndices['csr'] > 0" aria-label="Previous CSR photo">‹</button>
                        <button type="button" class="carousel-btn next" (click)="nextImage('csr', 3)" *ngIf="carouselIndices['csr'] < 2" aria-label="Next CSR photo">›</button>
                      </div>
                    </div>
                  </div>

                  <div class="accordion-item" [class.expanded]="expandedItems['certificate']">
                    <button type="button" class="accordion-trigger" (click)="toggleItem('certificate')">
                      <img src="assets/imbs-logo.png" alt="IMBS Logo" class="org-thumb" loading="lazy" />
                      <span class="accordion-meta">
                        <strong>Certificate of Appreciation</strong>
                        <span>Secondary School Gonahena · Mar 2025</span>
                      </span>
                      <span class="chevron" aria-hidden="true">⌄</span>
                    </button>
                    <div class="accordion-body" [@slideDown]="expandedItems['certificate'] ? 'expanded' : 'collapsed'">
                      <p>Awarded for conducting an educational Robotics &amp; IoT Workshop supporting student STEM learning.</p>
                      <img
                        src="assets/imbs diploma csr Certificate of Appreciation.jpg"
                        alt="Certificate of Appreciation"
                        class="activity-thumb"
                        loading="lazy"
                        (click)="openLightbox('assets/imbs diploma csr Certificate of Appreciation.jpg', 'Certificate of Appreciation', 'Awarded by Secondary School Gonahena for conducting a Robotics Workshop (Mar 2025).', 'Volunteering')"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Column 2: Academic Milestones (Graduation, Transcript & A/L Results) -->
            <div class="bento-card activity-group">
              <div class="activity-group-head">
                <div>
                  <span class="card-kicker">Academic</span>
                  <h3>Graduation &amp; Results</h3>
                </div>
                <span class="scroll-hint" aria-hidden="true">Scroll ↕</span>
              </div>

              <div class="activity-scroll-area">
                <div class="accordion-list">
                  <div class="accordion-item" [class.expanded]="expandedItems['graduation']">
                    <button type="button" class="accordion-trigger" (click)="toggleItem('graduation')">
                      <img src="assets/imbs-logo.png" alt="IMBS Logo" class="org-thumb" loading="lazy" />
                      <span class="accordion-meta">
                        <strong>IMBS 20th Convocation — Diploma Award</strong>
                        <span>Diploma in Business Management · 2025</span>
                      </span>
                      <span class="chevron" aria-hidden="true">⌄</span>
                    </button>
                    <div class="accordion-body" [@slideDown]="expandedItems['graduation'] ? 'expanded' : 'collapsed'">
                      <p>Conferred the Diploma in Business Management with Merit Pass (GPA 3.89 / 4.00) at the IMBS Green Campus 20th Convocation.</p>
                      <div class="mini-carousel">
                        <div class="carousel-track" [style.transform]="'translateX(-' + (carouselIndices['graduation'] * 100) + '%)'">
                          <img
                            src="assets/imbs-convocation-award.jpg"
                            alt="IMBS 20th Convocation Diploma Award"
                            class="thumb-top"
                            loading="lazy"
                            (click)="openLightbox('assets/imbs-convocation-award.jpg', 'IMBS 20th Convocation — Diploma Award 2025', 'Receiving the Diploma in Business Management award on stage at the 20th Convocation.', 'Academic')"
                          />
                          <img
                            src="assets/imbs-graduation-portrait.jpg"
                            alt="IMBS Graduation Portrait"
                            class="thumb-portrait"
                            loading="lazy"
                            (click)="openLightbox('assets/imbs-graduation-portrait.jpg', 'Diploma Graduation Portrait', 'IMBS Green Campus 20th Convocation (2025).', 'Academic')"
                          />
                        </div>
                        <button type="button" class="carousel-btn prev" (click)="previousImage('graduation')" *ngIf="carouselIndices['graduation'] > 0" aria-label="Previous graduation photo">‹</button>
                        <button type="button" class="carousel-btn next" (click)="nextImage('graduation', 2)" *ngIf="carouselIndices['graduation'] < 1" aria-label="Next graduation photo">›</button>
                      </div>
                    </div>
                  </div>

                  <div class="accordion-item" [class.expanded]="expandedItems['diploma']">
                    <button type="button" class="accordion-trigger" (click)="toggleItem('diploma')">
                      <img src="assets/imbs-logo.png" alt="IMBS Logo" class="org-thumb" loading="lazy" />
                      <span class="accordion-meta">
                        <strong>Official Academic Transcript</strong>
                        <span>IMBS / DLC · Merit Pass (GPA 3.89)</span>
                      </span>
                      <span class="chevron" aria-hidden="true">⌄</span>
                    </button>
                    <div class="accordion-body" [@slideDown]="expandedItems['diploma'] ? 'expanded' : 'collapsed'">
                      <p>SLQF Level 03 (30 Credits) — A+ in Management, HRM, Marketing Management, and Management Internship Project Report.</p>
                      <img
                        src="assets/imbs-official-transcript.jpg"
                        alt="IMBS Official Academic Transcript"
                        class="activity-thumb thumb-top"
                        loading="lazy"
                        (click)="openLightbox('assets/imbs-official-transcript.jpg', 'IMBS / DLC Official Academic Transcript', 'Diploma in Business Management · GPA 3.89 · Merit Pass (Issued Dec 2025).', 'Academic')"
                      />
                    </div>
                  </div>

                  <div class="accordion-item" [class.expanded]="expandedItems['al']">
                    <button type="button" class="accordion-trigger" (click)="toggleItem('al')">
                      <img src="assets/maliyadeva-logo.png" alt="Maliyadeva College Logo" class="org-thumb" loading="lazy" />
                      <span class="accordion-meta">
                        <strong>G.C.E. A/L Examination Results</strong>
                        <span>Physical Science · Z-Score 1.3533</span>
                      </span>
                      <span class="chevron" aria-hidden="true">⌄</span>
                    </button>
                    <div class="accordion-body" [@slideDown]="expandedItems['al'] ? 'expanded' : 'collapsed'">
                      <p>Department of Examinations, Sri Lanka (2021/2022) — Physical Science stream: 2 Bs, 1 C · District Rank 298 · Island Rank 3840.</p>
                      <img
                        src="assets/al-results-2021.jpg"
                        alt="G.C.E. A/L Examination Results Sheet"
                        class="activity-thumb thumb-top"
                        loading="lazy"
                        (click)="openLightbox('assets/al-results-2021.jpg', 'G.C.E. (A/L) Examination Results — 2021 (2022)', 'Physical Science · Z-Score: 1.3533 · District Rank: 298 · Island Rank: 3840.', 'Academic')"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Column 3: Karate -->
            <div class="bento-card activity-group">
              <div class="activity-group-head">
                <div>
                  <span class="card-kicker">Discipline</span>
                  <h3>Shotokan Karate</h3>
                </div>
                <span class="scroll-hint" aria-hidden="true">Scroll ↕</span>
              </div>

              <div class="activity-scroll-area">
                <div class="accordion-list">
                  <div class="accordion-item" [class.expanded]="expandedItems['karate1']">
                    <button type="button" class="accordion-trigger" (click)="toggleItem('karate1')">
                      <span class="accordion-meta">
                        <strong>Best Eight — Certificate of Merit</strong>
                        <span>3rd USKU Karate Championship 2016</span>
                      </span>
                      <span class="chevron" aria-hidden="true">⌄</span>
                    </button>
                    <div class="accordion-body" [@slideDown]="expandedItems['karate1'] ? 'expanded' : 'collapsed'">
                      <p>Achieved Best Eight at the 3rd USKU Karate Championship (Apr 2016, YMBA Kurunegala).</p>
                      <img
                        src="assets/Karate Championship.jpg"
                        alt="Karate Championship Certificate"
                        class="activity-thumb"
                        loading="lazy"
                        (click)="openLightbox('assets/Karate Championship.jpg', '3rd USKU Karate Championship 2016', 'Certificate of Merit — Best Eight (Universal Shotokan Karate Union of Sri Lanka).', 'Karate')"
                      />
                    </div>
                  </div>

                  <div class="accordion-item" [class.expanded]="expandedItems['karate2']">
                    <button type="button" class="accordion-trigger" (click)="toggleItem('karate2')">
                      <span class="accordion-meta">
                        <strong>Kata &amp; Kumite Seminar</strong>
                        <span>Universal Shotokan Karate Union · 2016</span>
                      </span>
                      <span class="chevron" aria-hidden="true">⌄</span>
                    </button>
                    <div class="accordion-body" [@slideDown]="expandedItems['karate2'] ? 'expanded' : 'collapsed'">
                      <p>Completed Kata &amp; Kumite Seminar conducted by Hanshi Kenichi Fukamizu (Japan).</p>
                      <img
                        src="assets/karate and umithe seminar.jpg"
                        alt="Karate Seminar Certificate"
                        class="activity-thumb"
                        loading="lazy"
                        (click)="openLightbox('assets/karate and umithe seminar.jpg', 'Kata & Kumite Seminar (2016)', 'Conducted by Hanshi Kenichi Fukamizu (Japan) under USKU Sri Lanka.', 'Karate')"
                      />
                    </div>
                  </div>

                  <div class="accordion-item" [class.expanded]="expandedItems['karate3']">
                    <button type="button" class="accordion-trigger" (click)="toggleItem('karate3')">
                      <span class="accordion-meta">
                        <strong>10th &amp; 9th Kyu Proficiency</strong>
                        <span>USKU Sri Lanka · 2015 – 2016</span>
                      </span>
                      <span class="chevron" aria-hidden="true">⌄</span>
                    </button>
                    <div class="accordion-body" [@slideDown]="expandedItems['karate3'] ? 'expanded' : 'collapsed'">
                      <p>Certified in 10th Kyu (Nov 2015) and promoted to 9th Kyu (Feb 2016) under USKU Sri Lanka, affiliated with USKU Japan.</p>
                      <div class="dual-thumbs">
                        <img
                          src="assets/karate 10 th kyu.jpg"
                          alt="10th Kyu Certificate"
                          class="activity-thumb"
                          loading="lazy"
                          (click)="openLightbox('assets/karate 10 th kyu.jpg', '10th Kyu Proficiency Certificate', 'Shotokan Karate grading examination (Nov 2015).', 'Karate')"
                        />
                        <img
                          src="assets/karate 9 th kyu.jpg"
                          alt="9th Kyu Certificate"
                          class="activity-thumb"
                          loading="lazy"
                          (click)="openLightbox('assets/karate 9 th kyu.jpg', '9th Kyu Proficiency Certificate', 'Shotokan Karate promotion grading (Feb 2016).', 'Karate')"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- References & Testimonials -->
      <app-references></app-references>

      <!-- Contact Section: macOS Mail-Inspired Window -->
      <section id="contact" class="section contact-section">
        <div class="container">
          <div class="apple-section-head">
            <span class="apple-eyebrow">Contact</span>
            <h2 class="apple-section-title">Get in <span class="serif-italic">Touch</span></h2>
            <p class="apple-section-subtitle">
              Open to software engineering roles, enterprise systems, and meaningful collaborations.
            </p>
          </div>

          <div class="contact-layout">
            <div class="mac-window contact-window">
              <div class="mac-window-bar">
                <div class="mac-dots" aria-hidden="true">
                  <span class="mac-dot red"></span>
                  <span class="mac-dot yellow"></span>
                  <span class="mac-dot green"></span>
                </div>
                <span class="mac-window-title">New Message — kalanam890&#64;gmail.com</span>
                <span class="mac-window-plus" aria-hidden="true"></span>
              </div>

              <form (ngSubmit)="onSubmit()" #contactForm="ngForm" class="contact-form">
                <div class="form-row">
                  <div class="form-group">
                    <label for="name">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      [(ngModel)]="message.name"
                      required
                      class="form-input"
                      placeholder="Your full name"
                    />
                  </div>
                  <div class="form-group">
                    <label for="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      [(ngModel)]="message.email"
                      required
                      email
                      class="form-input"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div class="form-group">
                  <label for="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    [(ngModel)]="message.subject"
                    class="form-input"
                    placeholder="Project, opportunity, or collaboration"
                  />
                </div>

                <div class="form-group">
                  <label for="messageText">Message</label>
                  <textarea
                    id="messageText"
                    name="messageText"
                    [(ngModel)]="message.message"
                    required
                    rows="5"
                    class="form-textarea"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  [disabled]="!contactForm.form.valid || isSubmitting"
                  class="btn btn-primary submit-btn"
                >
                  <span *ngIf="!isSubmitting">Send Message →</span>
                  <span *ngIf="isSubmitting">Sending...</span>
                </button>

                <div *ngIf="submitSuccess" class="feedback success">
                  ✓ Message sent successfully. I'll get back to you soon.
                </div>
                <div *ngIf="submitError" class="feedback error">
                  ✕ {{ submitError }}
                </div>
              </form>
            </div>

            <div class="contact-sidebar">
              <div class="contact-tile email-tile">
                <a href="mailto:kalanam890@gmail.com" class="email-main-link">
                  <span class="tile-label">Email</span>
                  <strong>kalanam890{{ '@' }}gmail.com</strong>
                </a>
                <button type="button" class="copy-pill" (click)="copyEmail()" aria-label="Copy email address">
                  Copy
                </button>
              </div>

              <a href="https://wa.me/94702018278" target="_blank" rel="noopener noreferrer" class="contact-tile">
                <span class="tile-label">WhatsApp / Phone</span>
                <strong>+94 70 201 8278</strong>
                <span class="tile-arrow" aria-hidden="true">↗</span>
              </a>

              <div class="contact-tile static-tile">
                <span class="tile-label">Location</span>
                <strong>Kurunegala / Colombo, Sri Lanka</strong>
              </div>

              <a
                href="assets/cv/Kalana_Warnakulasooriya_CV.pdf?v=202612"
                download="Kalana_Warnakulasooriya_CV.pdf"
                class="contact-tile resume-tile"
              >
                <span class="tile-label">Curriculum Vitae</span>
                <strong>Download Updated CV (PDF)</strong>
                <span class="tile-arrow" aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <!-- Socials Bento Strip -->
          <div class="socials-block">
            <div class="socials-head">
              <span class="card-kicker">Connect Online</span>
              <h3>Maintained Social Profiles</h3>
            </div>
            <div class="socials-bento">
              <a
                *ngFor="let social of socialProfiles"
                [href]="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="social-bento-card"
              >
                <div class="social-card-top">
                  <span class="social-icon-box" [ngSwitch]="social.id" aria-hidden="true">
                    <svg *ngSwitchCase="'linkedin'" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    <svg *ngSwitchCase="'github'" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                    <svg *ngSwitchCase="'whatsapp'" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.016c0 1.766.461 3.489 1.336 5.008L2 22l5.102-1.336a9.96 9.96 0 0 0 4.929 1.258h.004c5.52 0 10.012-4.492 10.012-10.016A9.95 9.95 0 0 0 19.12 4.93 9.947 9.947 0 0 0 12.031 2zm5.828 14.172c-.246.695-1.434 1.328-1.984 1.41-.508.074-1.168.105-1.883-.121-.434-.137-.992-.324-1.707-.633-3.004-1.297-4.965-4.324-5.117-4.523-.148-.199-1.223-1.629-1.223-3.105 0-1.477.773-2.203 1.047-2.504.273-.301.598-.375.797-.375.199 0 .398.004.574.012.184.008.43-.07.672.512.246.598.844 2.066.918 2.215.074.148.125.324.023.523-.102.199-.148.324-.297.5-.148.172-.316.387-.449.52-.148.148-.305.312-.129.613.172.301.77 1.273 1.656 2.062 1.141 1.016 2.102 1.332 2.402 1.48.301.148.477.125.652-.074.176-.199.75-.875.949-1.176.199-.301.398-.25.672-.148.273.102 1.746.824 2.047.973.301.148.5.223.574.348.074.125.074.723-.172 1.418z"/></svg>
                    <svg *ngSwitchCase="'instagram'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                    <svg *ngSwitchCase="'threads'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>
                    <svg *ngSwitchCase="'x'" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    <svg *ngSwitchCase="'facebook'" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>
                  </span>
                  <span class="social-ext" aria-hidden="true">↗</span>
                </div>
                <strong>{{ social.name }}</strong>
                <span class="social-handle">{{ social.handle }}</span>
                <p class="social-tag">{{ social.tagline }}</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Shared macOS Lightbox for Awards, Graduation & Results -->
      <dialog #homeLightbox class="home-lightbox" (click)="onLightboxBackdrop($event)" (close)="onLightboxClosed()">
        <div class="lightbox-shell" *ngIf="activeLightbox as item">
          <div class="mac-window-bar">
            <div class="mac-dots" aria-hidden="true">
              <span class="mac-dot red"></span>
              <span class="mac-dot yellow"></span>
              <span class="mac-dot green"></span>
            </div>
            <span class="mac-window-title">{{ item.category }} — {{ item.title }}</span>
            <button type="button" class="lightbox-close" (click)="closeLightbox()" aria-label="Close preview">✕</button>
          </div>
          <div class="lightbox-stage">
            <img [src]="item.src" [alt]="item.title" />
          </div>
          <div class="lightbox-caption">
            <strong>{{ item.title }}</strong>
            <p>{{ item.caption }}</p>
          </div>
        </div>
      </dialog>
    </div>
  `,
  styles: [`
    .home-container {
      min-height: 100vh;
    }

    .section {
      position: relative;
      padding: 88px 0;
      scroll-margin-top: 72px;
    }

    .section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: min(760px, 82%);
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(var(--code-rgb), 0.16), transparent);
      pointer-events: none;
    }

    .code-accent {
      color: var(--accent-code);
      font-weight: 600;
    }

    /* ---------------- Hero macOS Window ---------------- */
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 88px 0 44px;
    }

    .hero-shell {
      width: 100%;
    }

    .hero-window {
      max-width: 1080px;
      margin: 0 auto;
    }

    .mac-address-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 14px;
      border-radius: 999px;
      background: var(--surface-subtle);
      border: 1px solid var(--border-color);
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--text-secondary);
    }

    .lock-icon {
      color: var(--accent-code);
    }

    .hero-window-body {
      position: relative;
      padding: 42px 48px 30px;
      display: flex;
      flex-direction: column;
      gap: 28px;
      background:
        radial-gradient(ellipse 72% 52% at 22% 8%, rgba(var(--code-rgb), 0.095), transparent 62%),
        radial-gradient(ellipse 58% 55% at 86% 82%, rgba(var(--emerald-rgb), 0.085), transparent 65%);
    }

    .hero-status-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.78rem;
      font-weight: 500;
      color: var(--text-secondary);
      padding: 6px 13px;
      border-radius: 999px;
      background: var(--surface-subtle);
      border: 1px solid rgba(var(--code-rgb), 0.22);
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent-code);
      box-shadow: 0 0 10px rgba(var(--code-rgb), 0.9);
    }

    .hero-location-chip {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--text-tertiary);
    }

    .hero-split {
      display: grid;
      grid-template-columns: minmax(0, 1.28fr) minmax(250px, 0.72fr);
      gap: 36px;
      align-items: center;
    }

    .hero-main-col {
      display: flex;
      flex-direction: column;
      gap: 22px;
      min-width: 0;
    }

    .hero-headline {
      font-size: clamp(2.35rem, 5.2vw, 4.15rem);
      font-weight: 600;
      letter-spacing: -0.04em;
      line-height: 1.04;
      color: var(--text-heading);
      text-shadow: var(--hero-text-glow);
      margin: 0;
    }

    .hero-serif {
      font-size: 1.09em;
      font-weight: 400;
      color: var(--accent-code);
      text-shadow: var(--code-text-glow);
      padding-right: 0.06em;
    }

    .hero-intro {
      display: flex;
      flex-direction: column;
      gap: 5px;
      max-width: 560px;
    }

    .bio-lead {
      font-size: 0.96rem;
      font-weight: 600;
      color: var(--text-heading);
      margin: 0;
    }

    .bio-sub {
      font-size: 0.87rem;
      color: var(--text-secondary);
      margin: 0;
      line-height: 1.58;
    }

    .hero-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 0.84rem;
      font-weight: 500;
      letter-spacing: -0.01em;
      padding: 10px 18px;
      border-radius: 999px;
      border: 1px solid transparent;
      transition: transform 0.22s var(--ease-apple), background-color 0.22s ease, border-color 0.22s ease;
    }

    .btn:hover:not(:disabled) {
      transform: translateY(-1.5px);
    }

    .btn-primary {
      background: var(--accent);
      color: var(--accent-contrast);
      box-shadow: 0 8px 24px var(--accent-glow);
    }

    .btn-primary:hover:not(:disabled) {
      opacity: 0.92;
    }

    .btn-glass {
      background: var(--surface-pill);
      color: var(--text-heading);
      border-color: var(--border-strong);
      box-shadow: var(--specular-top);
    }

    .btn-glass:hover {
      background: var(--surface-pill-active);
      border-color: rgba(var(--code-rgb), 0.45);
    }

    .btn-ghost {
      color: var(--text-secondary);
      border-color: var(--border-color);
      background: transparent;
    }

    .btn-ghost:hover {
      color: var(--accent-code);
      border-color: rgba(var(--code-rgb), 0.4);
    }

    .hero-metrics {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .metric-chip {
      display: inline-flex;
      align-items: baseline;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 12px;
      background: var(--surface-subtle);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      font-size: 0.76rem;
      transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s var(--ease-apple);
    }

    .metric-chip:hover {
      border-color: rgba(var(--code-rgb), 0.45);
      background: var(--card-bg-hover);
      transform: translateY(-1px);
    }

    .metric-chip strong {
      font-family: var(--font-mono);
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--accent-code);
    }

    /* Prominent Studio Portrait Card */
    .hero-portrait-col {
      display: flex;
      justify-content: flex-end;
    }

    .hero-portrait-card {
      width: 100%;
      max-width: 300px;
      border-radius: 20px;
      overflow: hidden;
      background: #080c0a;
      border: 1px solid rgba(var(--code-rgb), 0.2);
      box-shadow: 0 24px 54px rgba(0, 0, 0, 0.48), 0 0 28px rgba(var(--code-rgb), 0.065), var(--specular-top);
    }

    .portrait-frame {
      width: 100%;
      aspect-ratio: 4 / 4.6;
      overflow: hidden;
      background: #060608;
    }

    .hero-portrait-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 14%;
      display: block;
      transition: transform 0.55s var(--ease-apple);
    }

    .hero-portrait-card:hover .hero-portrait-img {
      transform: scale(1.03);
    }

    .portrait-footer {
      padding: 12px 14px;
      background: rgba(18, 18, 22, 0.94);
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .portrait-name {
      font-size: 0.8rem;
      font-weight: 600;
      color: #f5f5f7;
      letter-spacing: -0.01em;
    }

    .bio-links {
      display: flex;
      gap: 12px;
    }

    .bio-links a {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      font-weight: 500;
      color: #98989f;
    }

    .bio-links a:hover {
      color: #80EF80;
    }

    .hero-scroll-cue {
      align-self: center;
      margin-top: 4px;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      background: transparent;
      color: var(--text-tertiary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s ease, border-color 0.2s ease, transform 0.25s var(--ease-apple);
    }

    .hero-scroll-cue:hover {
      color: var(--accent-code);
      border-color: rgba(var(--code-rgb), 0.45);
      transform: translateY(3px);
    }

    /* ---------------- Shared Bento Cards & Tags ---------------- */
    .bento-card {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 20px;
      box-shadow: var(--shadow-sm), var(--specular-top);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      transition: border-color 0.25s ease, transform 0.3s var(--ease-apple), background-color 0.25s ease;
    }

    .bento-card:hover {
      border-color: rgba(var(--code-rgb), 0.34);
      background: var(--card-bg-hover);
      box-shadow: var(--shadow-md), 0 0 28px rgba(var(--code-rgb), 0.08), var(--specular-top);
    }

    .card-kicker {
      display: inline-block;
      font-family: var(--font-mono);
      font-size: 0.68rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent-code);
      margin-bottom: 6px;
    }

    .mono-date {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--text-tertiary);
      white-space: nowrap;
    }

    .chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .pill-tag {
      font-size: 0.74rem;
      font-weight: 500;
      color: var(--text-secondary);
      padding: 4px 10px;
      border-radius: 999px;
      background: var(--surface-subtle);
      border: 1px solid var(--border-color);
      transition: color 0.2s ease, border-color 0.2s ease;
    }

    .pill-tag.accent {
      color: var(--accent-code);
      border-color: rgba(var(--code-rgb), 0.32);
      background: rgba(var(--code-rgb), 0.09);
    }

    /* ---------------- About Bento ---------------- */
    .about-bento {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
    }

    .about-narrative {
      grid-column: 1 / -1;
      padding: 32px;
    }

    .about-lead {
      font-size: 1.15rem;
      font-weight: 500;
      letter-spacing: -0.015em;
      color: var(--text-heading);
      line-height: 1.55;
      margin-bottom: 12px;
    }

    .about-body {
      font-size: 0.94rem;
      color: var(--text-secondary);
      line-height: 1.7;
      margin: 0;
    }

    .about-feature {
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .bento-media {
      height: 270px;
      overflow: hidden;
      border-bottom: 1px solid var(--border-color);
    }

    .bento-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.5s var(--ease-apple);
    }

    .media-focus {
      object-position: center 22%;
    }

    .media-strengths {
      object-position: center 10%;
    }

    .about-feature:hover .bento-media img {
      transform: scale(1.03);
    }

    .bento-copy {
      padding: 22px 24px 24px;
    }

    .bento-copy h3 {
      font-size: 1.1rem;
      margin-bottom: 8px;
    }

    .bento-copy p {
      font-size: 0.87rem;
      margin: 0;
      line-height: 1.6;
    }

    .about-meta-strip {
      grid-column: 1 / -1;
      padding: 20px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
    }

    .meta-block {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .meta-block .card-kicker {
      margin: 0;
    }

    .meta-divider {
      width: 1px;
      height: 40px;
      background: var(--border-color);
    }

    /* ---------------- Education ---------------- */
    .edu-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
    }

    .edu-card {
      display: flex;
      gap: 16px;
      padding: 22px;
      border-radius: 18px;
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      box-shadow: var(--shadow-sm), var(--specular-top);
      transition: border-color 0.25s ease, transform 0.25s var(--ease-apple);
    }

    .edu-card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
    }

    .edu-logo-box {
      width: 52px;
      height: 52px;
      border-radius: 13px;
      background: #ffffff;
      border: 1px solid var(--border-color);
      padding: 6px;
      flex-shrink: 0;
      display: grid;
      place-items: center;
    }

    .edu-logo-box img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .edu-body {
      flex: 1;
      min-width: 0;
    }

    .edu-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 4px;
    }

    .edu-top h3 {
      font-size: 0.98rem;
      line-height: 1.35;
    }

    .edu-inst {
      font-size: 0.84rem;
      color: var(--text-secondary);
      margin-bottom: 8px;
    }

    .edu-note {
      font-size: 0.8rem;
      color: var(--text-tertiary);
      margin: 0;
      line-height: 1.5;
    }

    .edu-note-spaced {
      margin-top: 8px;
    }

    .edu-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    /* ---------------- Featured Projects ---------------- */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }

    .project-card {
      display: flex;
      flex-direction: column;
      border-radius: 18px;
      overflow: hidden;
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      box-shadow: var(--shadow-sm), var(--specular-top);
      transition: border-color 0.25s ease, transform 0.3s var(--ease-apple), box-shadow 0.3s ease;
    }

    .project-card:hover {
      border-color: rgba(var(--code-rgb), 0.35);
      transform: translateY(-4px);
      box-shadow: var(--shadow-md), var(--specular-top);
    }

    .project-chrome {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 34px;
      padding: 0 12px;
      background: var(--window-chrome);
      border-bottom: 1px solid var(--border-color);
    }

    .mini-dots {
      display: inline-flex;
      gap: 5px;
    }

    .mini-dots span {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: rgba(142, 142, 147, 0.35);
    }

    .project-card:hover .mini-dots span:nth-child(1) { background: var(--mac-red); }
    .project-card:hover .mini-dots span:nth-child(2) { background: var(--mac-yellow); }
    .project-card:hover .mini-dots span:nth-child(3) { background: var(--mac-green); }

    .project-status {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent-code);
    }

    .project-media {
      position: relative;
      height: 190px;
      overflow: hidden;
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border-color);
    }

    .project-media > img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.5s var(--ease-apple);
    }

    .project-card:hover .project-media > img {
      transform: scale(1.04);
    }

    .carousel-track {
      display: flex;
      height: 100%;
      transition: transform 0.35s var(--ease-apple);
    }

    .carousel-track img {
      width: 100%;
      min-width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .carousel-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.25);
      background: rgba(11, 11, 13, 0.68);
      color: #fff;
      font-size: 1.1rem;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(8px);
    }

    .carousel-btn.prev { left: 8px; }
    .carousel-btn.next { right: 8px; }
    .carousel-btn:disabled { opacity: 0.3; cursor: default; }

    .carousel-dots {
      position: absolute;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 5px;
      padding: 4px 8px;
      border-radius: 999px;
      background: rgba(11, 11, 13, 0.55);
      backdrop-filter: blur(8px);
    }

    .c-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      border: 0;
      padding: 0;
      background: rgba(255, 255, 255, 0.4);
    }

    .c-dot.active {
      background: var(--accent-code);
      width: 14px;
      border-radius: 999px;
    }

    .project-content {
      padding: 18px 20px 20px;
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: 10px;
    }

    .project-head {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .project-head h3 {
      font-size: 1rem;
      line-height: 1.3;
    }

    .project-desc {
      font-size: 0.84rem;
      color: var(--text-secondary);
      line-height: 1.6;
      margin: 0;
      flex: 1;
    }

    .project-links {
      display: flex;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid var(--border-color);
      margin-top: 4px;
    }

    .proj-link {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      font-weight: 500;
      color: var(--text-heading);
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid var(--border-color);
      background: var(--surface-subtle);
      transition: border-color 0.2s ease, color 0.2s ease;
    }

    .proj-link:hover,
    .proj-link.live {
      color: var(--accent-code);
      border-color: rgba(var(--code-rgb), 0.4);
    }

    .section-footer {
      margin-top: 28px;
      display: flex;
      justify-content: center;
    }

    /* ---------------- Skills Bento ---------------- */
    .skills-bento {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }

    .skill-group {
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .skill-group-head h3 {
      font-size: 1rem;
      margin: 0;
    }

    .skill-group .pill-tag:hover {
      color: var(--accent-code);
      border-color: rgba(var(--code-rgb), 0.4);
    }

    /* ---------------- Awards ---------------- */
    .awards-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
    }

    .award-card {
      border-radius: 18px;
      overflow: hidden;
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      box-shadow: var(--shadow-sm), var(--specular-top);
      display: flex;
      flex-direction: column;
      transition: border-color 0.25s ease, transform 0.3s var(--ease-apple);
    }

    .award-card:hover {
      border-color: rgba(var(--code-rgb), 0.35);
      transform: translateY(-3px);
    }

    .award-media {
      position: relative;
      width: 100%;
      height: 270px;
      padding: 0;
      border: 0;
      border-bottom: 1px solid var(--border-color);
      background: #07080b;
      overflow: hidden;
      display: block;
      cursor: pointer;
    }

    .award-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.5s var(--ease-apple);
    }

    .award-img-codearena {
      object-position: center 62%;
    }

    .award-img-coderush {
      object-position: center 18%;
    }

    .award-media-contain {
      padding: 8px;
      background: #06070a;
    }

    .award-media-contain img {
      object-fit: contain;
    }

    .award-card:hover .award-media img {
      transform: scale(1.03);
    }

    .zoom-chip {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: rgba(11, 11, 13, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.18);
      color: #80EF80;
      font-size: 0.78rem;
      display: grid;
      place-items: center;
      backdrop-filter: blur(8px);
      opacity: 0;
      transition: opacity 0.2s ease;
    }

    .award-card:hover .zoom-chip {
      opacity: 1;
    }

    .award-body {
      padding: 20px 22px 22px;
    }

    .award-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }

    .award-rank {
      font-family: var(--font-mono);
      font-size: 0.74rem;
      font-weight: 600;
      color: var(--accent-code);
      letter-spacing: 0.02em;
    }

    .award-body h3 {
      font-size: 1.08rem;
      margin-bottom: 6px;
    }

    .award-body p {
      font-size: 0.85rem;
      margin: 0;
      line-height: 1.55;
    }

    /* ---------------- Activities: Uniform Fixed-Height Scrollable Columns ---------------- */
    .activities-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }

    .activity-group {
      height: 520px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      padding: 20px 18px 16px;
    }

    .activity-group-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      padding-bottom: 14px;
      margin-bottom: 12px;
      border-bottom: 1px solid var(--border-color);
      flex-shrink: 0;
    }

    .activity-group-head h3 {
      font-size: 1.04rem;
      margin: 0;
    }

    .scroll-hint {
      font-family: var(--font-mono);
      font-size: 0.64rem;
      color: var(--text-tertiary);
      padding: 3px 8px;
      border-radius: 999px;
      border: 1px solid var(--border-color);
      background: var(--surface-subtle);
      white-space: nowrap;
    }

    .activity-scroll-area {
      flex: 1;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding-right: 6px;
      scrollbar-width: thin;
      scrollbar-color: rgba(var(--code-rgb), 0.35) transparent;
    }

    .activity-scroll-area::-webkit-scrollbar {
      width: 5px;
    }

    .activity-scroll-area::-webkit-scrollbar-thumb {
      background: rgba(var(--code-rgb), 0.32);
      border-radius: 999px;
    }

    .accordion-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-bottom: 6px;
    }

    .accordion-item {
      border-radius: 14px;
      border: 1px solid var(--border-color);
      background: var(--surface-subtle);
      padding: 12px;
    }

    .accordion-trigger {
      width: 100%;
      border: 0;
      background: transparent;
      display: flex;
      align-items: center;
      gap: 10px;
      text-align: left;
      color: var(--text-heading);
    }

    .org-thumb {
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background: #fff;
      padding: 3px;
      object-fit: contain;
      flex-shrink: 0;
    }

    .accordion-meta {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .accordion-meta strong {
      font-size: 0.83rem;
      font-weight: 600;
      line-height: 1.3;
    }

    .accordion-meta span {
      font-size: 0.73rem;
      color: var(--text-tertiary);
    }

    .chevron {
      font-size: 1rem;
      color: var(--accent-code);
      transition: transform 0.25s var(--ease-apple);
    }

    .accordion-item.expanded .chevron {
      transform: rotate(180deg);
    }

    .accordion-body p {
      font-size: 0.79rem;
      color: var(--text-secondary);
      line-height: 1.55;
      margin: 0 0 10px;
    }

    .activity-thumb {
      width: 100%;
      height: 165px;
      object-fit: cover;
      border-radius: 10px;
      border: 1px solid var(--border-color);
      cursor: pointer;
      display: block;
      transition: opacity 0.2s ease;
    }

    .activity-thumb:hover {
      opacity: 0.92;
    }

    .thumb-top {
      object-position: center top;
    }

    .thumb-portrait {
      object-position: center 14%;
    }

    .dual-thumbs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .dual-thumbs .activity-thumb {
      height: 112px;
    }

    .mini-carousel {
      position: relative;
      height: 175px;
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid var(--border-color);
    }

    .mini-carousel img {
      cursor: pointer;
    }

    /* ---------------- Contact ---------------- */
    .contact-layout {
      display: grid;
      grid-template-columns: 1.25fr 0.75fr;
      gap: 20px;
      align-items: start;
    }

    .contact-form {
      padding: 26px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-group label {
      font-size: 0.76rem;
      font-weight: 500;
      color: var(--text-secondary);
    }

    .form-input,
    .form-textarea {
      width: 100%;
      padding: 11px 14px;
      border-radius: 12px;
      border: 1px solid var(--border-color);
      background: var(--surface-subtle);
      color: var(--text-heading);
      font-size: 0.88rem;
      transition: border-color 0.2s ease, background-color 0.2s ease;
    }

    .form-input::placeholder,
    .form-textarea::placeholder {
      color: var(--text-tertiary);
    }

    .form-input:focus,
    .form-textarea:focus {
      outline: none;
      border-color: rgba(var(--code-rgb), 0.5);
      background: var(--card-bg-hover);
    }

    .form-textarea {
      resize: vertical;
      min-height: 120px;
    }

    .submit-btn {
      align-self: flex-start;
      padding: 11px 22px;
    }

    .submit-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .feedback {
      font-size: 0.82rem;
      padding: 10px 14px;
      border-radius: 10px;
    }

    .feedback.success {
      background: rgba(var(--code-rgb), 0.12);
      color: var(--accent-code);
      border: 1px solid rgba(var(--code-rgb), 0.32);
    }

    .feedback.error {
      background: rgba(255, 95, 87, 0.12);
      color: #ff7b72;
      border: 1px solid rgba(255, 95, 87, 0.3);
    }

    .contact-sidebar {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .contact-tile {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 14px 18px;
      border-radius: 16px;
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      box-shadow: var(--specular-top);
      transition: border-color 0.2s ease, transform 0.22s var(--ease-apple), background-color 0.2s ease;
    }

    a.contact-tile:hover {
      border-color: rgba(var(--code-rgb), 0.42);
      background: var(--card-bg-hover);
      transform: translateY(-2px);
    }

    .tile-label {
      font-family: var(--font-mono);
      font-size: 0.66rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent-code);
    }

    .contact-tile strong {
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--text-heading);
    }

    .tile-arrow {
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-tertiary);
      font-size: 0.88rem;
    }

    .resume-tile {
      border-color: rgba(var(--code-rgb), 0.32);
      background: var(--surface-pill);
    }

    .email-tile {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .email-main-link {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .copy-pill {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      font-weight: 500;
      color: var(--accent-code);
      padding: 5px 11px;
      border-radius: 999px;
      border: 1px solid rgba(var(--code-rgb), 0.35);
      background: rgba(var(--code-rgb), 0.08);
      flex-shrink: 0;
      transition: background-color 0.2s ease, transform 0.2s var(--ease-apple);
    }

    .copy-pill:hover {
      background: rgba(var(--code-rgb), 0.18);
      transform: translateY(-1px);
    }

    /* Socials Bento Grid */
    .socials-block {
      margin-top: 32px;
      padding-top: 28px;
      border-top: 1px solid var(--border-color);
    }

    .socials-head {
      margin-bottom: 16px;
    }

    .socials-head h3 {
      font-size: 1.15rem;
      margin: 0;
    }

    .socials-bento {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
    }

    .social-bento-card {
      padding: 16px;
      border-radius: 16px;
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      box-shadow: var(--specular-top);
      display: flex;
      flex-direction: column;
      gap: 4px;
      transition: border-color 0.2s ease, transform 0.24s var(--ease-apple), background-color 0.2s ease;
    }

    .social-bento-card:hover {
      border-color: rgba(var(--code-rgb), 0.45);
      background: var(--card-bg-hover);
      transform: translateY(-3px);
    }

    .social-card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
    }

    .social-icon-box {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--surface-subtle);
      border: 1px solid var(--border-color);
      color: var(--accent-code);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .social-ext {
      font-size: 0.82rem;
      color: var(--text-tertiary);
    }

    .social-bento-card:hover .social-ext {
      color: var(--accent-code);
    }

    .social-bento-card strong {
      font-size: 0.9rem;
      color: var(--text-heading);
    }

    .social-handle {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--accent-code);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .social-tag {
      font-size: 0.75rem;
      color: var(--text-tertiary);
      margin: 4px 0 0;
      line-height: 1.45;
    }

    /* ---------------- Shared macOS Photo Lightbox ---------------- */
    .home-lightbox {
      width: min(920px, calc(100vw - 32px));
      max-height: calc(100dvh - 32px);
      margin: auto;
      padding: 0;
      border: 1px solid var(--window-border);
      border-radius: 20px;
      background: var(--bg-secondary);
      color: var(--text-primary);
      box-shadow: var(--window-shadow);
      overflow: hidden;
    }

    .home-lightbox::backdrop {
      background: rgba(0, 0, 0, 0.84);
      backdrop-filter: blur(10px);
    }

    .lightbox-close {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      background: var(--surface-subtle);
      color: var(--text-heading);
      font-size: 0.78rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .lightbox-stage {
      background: #060709;
      display: grid;
      place-items: center;
      padding: 16px;
    }

    .lightbox-stage img {
      max-width: 100%;
      max-height: 70dvh;
      object-fit: contain;
      border-radius: 10px;
      display: block;
    }

    .lightbox-caption {
      padding: 14px 20px 18px;
      border-top: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .lightbox-caption strong {
      font-size: 0.92rem;
      color: var(--text-heading);
    }

    .lightbox-caption p {
      font-size: 0.8rem;
      color: var(--text-secondary);
      margin: 0;
    }

    /* ---------------- Responsive ---------------- */
    @media (max-width: 1024px) {
      .hero-window-body {
        padding: 34px 28px 24px;
      }

      .hero-split {
        grid-template-columns: 1fr;
        gap: 28px;
      }

      .hero-portrait-col {
        justify-content: flex-start;
      }

      .projects-grid,
      .skills-bento,
      .activities-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .contact-layout {
        grid-template-columns: 1fr;
      }

      .socials-bento {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 720px) {
      .section {
        padding: 64px 0;
      }

      .hero {
        padding: 78px 0 32px;
        min-height: auto;
      }

      .hero-window-body {
        padding: 24px 18px 20px;
        gap: 22px;
      }

      .hero-portrait-col {
        justify-content: center;
      }

      .about-bento,
      .edu-list,
      .projects-grid,
      .skills-bento,
      .awards-grid,
      .activities-grid,
      .socials-bento,
      .form-row {
        grid-template-columns: 1fr;
      }

      .activity-group {
        height: 440px;
      }

      .meta-divider {
        display: none;
      }

      .edu-top {
        flex-direction: column;
        gap: 2px;
      }
    }
  `]
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('homeLightbox') homeLightbox!: ElementRef<HTMLDialogElement>;

  readonly socialProfiles: SocialProfile[] = SOCIAL_PROFILES;
  projectLinks: Record<string, { repo: string; live?: string }> = {};

  showMoreProjects = false;
  activeLightbox: LightboxPhoto | null = null;
  private previousOverflow = '';

  readonly skillGroups: SkillGroup[] = [
    {
      tag: 'Core',
      title: 'Languages',
      items: ['C#', 'Java', 'JavaScript', 'TypeScript', 'SQL']
    },
    {
      tag: 'UI',
      title: 'Frontend',
      items: ['React', 'Next.js', 'Angular', 'Material UI', 'HTML', 'CSS', 'Tailwind CSS']
    },
    {
      tag: 'Services',
      title: 'Backend & APIs',
      items: ['ASP.NET Core (.NET 6/8)', 'Spring Boot', 'Node.js', 'REST APIs', 'JWT']
    },
    {
      tag: 'Persistence',
      title: 'Databases & Data Access',
      items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'SQLite', 'Dapper', 'EF Core', 'T-SQL']
    },
    {
      tag: 'Systems',
      title: 'Architecture & DevOps',
      items: ['Clean Architecture', 'Microservices', 'RabbitMQ', 'Redis', 'Docker', 'Azure DevOps', 'Git', 'CI/CD']
    },
    {
      tag: 'Quality',
      title: 'Engineering Tools',
      items: ['SSDT', 'GitHub Actions', 'Postman', 'Swagger', 'Code Review', 'Regression Testing']
    }
  ];

  carouselIndices: { [key: string]: number } = {
    csr: 0,
    libreum: 0,
    graduation: 0
  };

  expandedItems: { [key: string]: boolean } = {
    coordinator: true,
    csr: false,
    certificate: false,
    graduation: true,
    diploma: false,
    al: false,
    karate1: true,
    karate2: false,
    karate3: false
  };

  message: ContactMessage = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };
  isSubmitting = false;
  submitSuccess = false;
  submitError = '';

  constructor(
    private contactService: ContactService,
    private githubService: GitHubService,
    private uiService: UiService
  ) {}

  ngOnInit() {
    this.githubService.getRepos().subscribe(repos => {
      if (!repos.length) return;
      const mappings: Record<string, string[]> = {
        agrilink: ['agrilink'],
        gearup: ['gearup', 'automobile'],
        fitsync: ['fitsync'],
        libreum: ['libreum', 'library'],
        gamershub: ['gamers', 'gamer']
      };
      for (const [key, keywords] of Object.entries(mappings)) {
        const match: GitHubRepo | undefined = this.githubService.matchRepo(repos, keywords);
        if (match) {
          this.projectLinks[key] = {
            repo: match.html_url,
            live: match.homepage && match.homepage.startsWith('http') ? match.homepage : undefined
          };
        }
      }
    });
  }

  copyEmail() {
    this.uiService.copyEmail();
  }

  toggleProjects() {
    this.showMoreProjects = !this.showMoreProjects;
  }

  toggleItem(itemKey: string) {
    this.expandedItems[itemKey] = !this.expandedItems[itemKey];
  }

  openLightbox(src: string, title: string, caption: string, category: string) {
    this.activeLightbox = { src, title, caption, category };
    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      if (this.homeLightbox?.nativeElement && !this.homeLightbox.nativeElement.open) {
        this.homeLightbox.nativeElement.showModal();
      }
    });
  }

  closeLightbox() {
    if (this.homeLightbox?.nativeElement.open) {
      this.homeLightbox.nativeElement.close();
    }
  }

  onLightboxBackdrop(event: MouseEvent) {
    if (event.target === this.homeLightbox?.nativeElement) {
      this.closeLightbox();
    }
  }

  onLightboxClosed() {
    this.activeLightbox = null;
    document.body.style.overflow = this.previousOverflow;
  }

  scrollTo(sectionId: string, event?: Event) {
    event?.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({
        top: Math.max(0, offsetTop),
        behavior: 'smooth'
      });
    }
  }

  nextImage(carouselKey: string, totalImages: number) {
    if (this.carouselIndices[carouselKey] < totalImages - 1) {
      this.carouselIndices[carouselKey]++;
    }
  }

  previousImage(carouselKey: string) {
    if (this.carouselIndices[carouselKey] > 0) {
      this.carouselIndices[carouselKey]--;
    }
  }

  goToImage(carouselKey: string, index: number) {
    this.carouselIndices[carouselKey] = index;
  }

  onSubmit() {
    if (this.isSubmitting) return;

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = '';

    this.contactService.sendMessage(this.message).subscribe({
      next: () => {
        this.submitSuccess = true;
        this.isSubmitting = false;
        this.message = { name: '', email: '', subject: '', message: '' };
        setTimeout(() => {
          this.submitSuccess = false;
        }, 5000);
      },
      error: (error) => {
        this.isSubmitting = false;
        this.submitError = 'Failed to send message. Please try again or email me directly.';
        console.error('Error sending message:', error);
        setTimeout(() => {
          this.submitError = '';
        }, 5000);
      }
    });
  }

  ngOnDestroy() {
    if (this.homeLightbox?.nativeElement.open) {
      this.homeLightbox.nativeElement.close();
    }
    if (this.activeLightbox) {
      document.body.style.overflow = this.previousOverflow;
    }
  }
}

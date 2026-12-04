import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  GitHubRepo,
  GitHubService,
  GitHubUser
} from '../../services/github.service';

interface LanguageStat {
  name: string;
  percent: number;
  count: number;
}

@Component({
  selector: 'app-github-activity',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="github" class="github-section" aria-labelledby="github-title">
      <div class="container">
        <div class="apple-section-head">
          <span class="apple-eyebrow">Open Source &amp; Code</span>
          <h2 id="github-title" class="apple-section-title">
            GitHub <span class="serif-italic">Repositories</span>
          </h2>
          <p class="apple-section-subtitle">
            Public personal and academic codebases from &#64;KalanaMW — primary enterprise ERP work is hosted privately on Azure DevOps.
          </p>
        </div>

        <article class="mac-window github-window">
          <div class="mac-window-bar">
            <div class="mac-dots" aria-hidden="true">
              <span class="mac-dot red"></span>
              <span class="mac-dot yellow"></span>
              <span class="mac-dot green"></span>
            </div>
            <span class="mac-window-title">github.com/KalanaMW — public repositories</span>
            <a
              href="https://github.com/KalanaMW"
              target="_blank"
              rel="noopener noreferrer"
              class="bar-ext-link"
            >
              Profile ↗
            </a>
          </div>

          <div class="github-body">
            <!-- Top KPI Strip -->
            <div class="gh-header-row">
              <div class="gh-identity">
                <span class="gh-handle">&#64;KalanaMW</span>
                <p>Full-Stack Projects &amp; Personal Repositories</p>
              </div>
              <div class="gh-stats">
                <div class="gh-stat">
                  <strong>{{ user?.public_repos ?? (displayRepos.length || '—') }}</strong>
                  <span>Public Repos</span>
                </div>
                <div class="gh-stat">
                  <strong>84+</strong>
                  <span>Enterprise PRs</span>
                </div>
                <div class="gh-stat">
                  <strong>{{ topLanguages.length ? topLanguages[0].name : 'TypeScript' }}</strong>
                  <span>Top Language</span>
                </div>
              </div>
            </div>

            <!-- Top Languages Bar -->
            <div class="lang-panel" *ngIf="topLanguages.length > 0">
              <div class="lang-head">
                <span class="panel-label">Public Repository Languages</span>
                <div class="lang-pills">
                  <span class="lang-pill" *ngFor="let lang of topLanguages; let idx = index">
                    <i class="lang-dot" [style.opacity]="1 - idx * 0.16"></i>
                    {{ lang.name }} <em>{{ lang.percent }}%</em>
                  </span>
                </div>
              </div>
              <div class="lang-bar" aria-hidden="true">
                <span
                  *ngFor="let lang of topLanguages; let idx = index"
                  [style.width.%]="lang.percent"
                  [style.opacity]="1 - idx * 0.16"
                ></span>
              </div>
            </div>

            <!-- Live Public Repos Grid -->
            <div class="repos-block">
              <div class="repos-head">
                <span class="panel-label">Recently Updated Repositories</span>
                <a
                  href="https://github.com/KalanaMW?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="all-repos-link"
                >
                  All repositories ↗
                </a>
              </div>

              <div class="repos-grid" *ngIf="displayRepos.length > 0; else loadingRepos">
                <a
                  *ngFor="let repo of displayRepos"
                  [href]="repo.html_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="repo-card"
                >
                  <div class="repo-top">
                    <strong>{{ repo.name }}</strong>
                    <span class="repo-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p class="repo-desc">
                    {{ repo.description || 'Full-stack software repository on GitHub.' }}
                  </p>
                  <div class="repo-meta">
                    <span class="repo-lang" *ngIf="repo.language">
                      <i class="lang-dot" aria-hidden="true"></i>
                      {{ repo.language }}
                    </span>
                    <span *ngIf="repo.stargazers_count > 0">★ {{ repo.stargazers_count }}</span>
                    <span class="repo-date">{{ formatUpdated(repo.updated_at) }}</span>
                  </div>
                </a>
              </div>

              <ng-template #loadingRepos>
                <div class="repos-fallback">
                  <p>{{ isLoading ? 'Loading live repositories from GitHub...' : 'Browse all projects and commits directly on GitHub.' }}</p>
                  <a
                    href="https://github.com/KalanaMW"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="fallback-btn"
                  >
                    Open github.com/KalanaMW ↗
                  </a>
                </div>
              </ng-template>
            </div>
          </div>
        </article>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }

    .github-section {
      padding: 40px 0 88px;
      scroll-margin-top: 72px;
    }

    .bar-ext-link {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      color: var(--accent-code);
      white-space: nowrap;
    }

    .bar-ext-link:hover {
      opacity: 0.8;
    }

    .github-body {
      padding: 28px 32px 32px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .gh-header-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border-color);
    }

    .gh-handle {
      font-family: var(--font-mono);
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--accent-code);
    }

    .gh-identity p {
      font-size: 0.84rem;
      color: var(--text-secondary);
      margin: 4px 0 0;
    }

    .gh-stats {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .gh-stat {
      min-width: 112px;
      padding: 10px 14px;
      border-radius: 14px;
      background: var(--surface-subtle);
      border: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .gh-stat strong {
      font-family: var(--font-mono);
      font-size: 1.05rem;
      color: var(--accent-code);
      line-height: 1.15;
    }

    .gh-stat span {
      font-size: 0.68rem;
      color: var(--text-tertiary);
      margin-top: 3px;
      white-space: nowrap;
    }

    .panel-label {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: var(--text-tertiary);
    }

    /* Languages */
    .lang-panel {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .lang-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .lang-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .lang-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.76rem;
      color: var(--text-secondary);
    }

    .lang-pill em {
      font-style: normal;
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--text-tertiary);
    }

    .lang-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent-code);
      display: inline-block;
    }

    .lang-bar {
      height: 7px;
      border-radius: 999px;
      overflow: hidden;
      display: flex;
      gap: 2px;
      background: var(--surface-subtle);
    }

    .lang-bar span {
      height: 100%;
      background: var(--accent-code);
      border-radius: 999px;
    }

    /* Repos */
    .repos-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    .all-repos-link {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--accent-code);
    }

    .repos-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }

    .repo-card {
      padding: 16px;
      border-radius: 14px;
      background: var(--surface-subtle);
      border: 1px solid var(--border-color);
      box-shadow: var(--specular-top);
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: border-color 0.2s ease, transform 0.22s var(--ease-apple), background-color 0.2s ease;
    }

    .repo-card:hover {
      border-color: rgba(var(--code-rgb), 0.42);
      background: var(--card-bg-hover);
      transform: translateY(-2px);
    }

    .repo-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .repo-top strong {
      font-size: 0.88rem;
      color: var(--text-heading);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .repo-arrow {
      color: var(--accent-code);
      font-size: 0.82rem;
      flex-shrink: 0;
    }

    .repo-desc {
      font-size: 0.78rem;
      color: var(--text-secondary);
      line-height: 1.5;
      margin: 0;
      flex: 1;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .repo-meta {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-mono);
      font-size: 0.68rem;
      color: var(--text-tertiary);
    }

    .repo-lang {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: var(--text-secondary);
    }

    .repo-date {
      margin-left: auto;
    }

    .repos-fallback {
      padding: 20px;
      border-radius: 14px;
      background: var(--surface-subtle);
      border: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
    }

    .repos-fallback p {
      font-size: 0.84rem;
      margin: 0;
    }

    .fallback-btn {
      font-family: var(--font-mono);
      font-size: 0.76rem;
      color: var(--accent-code);
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid rgba(var(--code-rgb), 0.35);
    }

    @media (max-width: 920px) {
      .repos-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 640px) {
      .github-body {
        padding: 20px 16px;
      }

      .repos-grid {
        grid-template-columns: 1fr;
      }

      .gh-stats {
        width: 100%;
      }

      .gh-stat {
        flex: 1;
        min-width: 0;
      }
    }
  `]
})
export class GitHubActivityComponent implements OnInit {
  user: GitHubUser | null = null;
  displayRepos: GitHubRepo[] = [];
  topLanguages: LanguageStat[] = [];
  isLoading = true;

  constructor(private github: GitHubService) {}

  ngOnInit() {
    this.github.getUser().subscribe(u => (this.user = u));

    this.github.getRepos().subscribe(repos => {
      this.isLoading = false;
      const own = repos.filter(r => !r.fork);
      const source = own.length > 0 ? own : repos;

      this.displayRepos = [...source]
        .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 6);

      const counts = new Map<string, number>();
      source.forEach(r => {
        if (r.language) counts.set(r.language, (counts.get(r.language) || 0) + 1);
      });
      const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
      if (total > 0) {
        this.topLanguages = Array.from(counts.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, count]) => ({
            name,
            count,
            percent: Math.max(4, Math.round((count / total) * 100))
          }));
      }
    });
  }

  formatUpdated(iso: string): string {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }
}

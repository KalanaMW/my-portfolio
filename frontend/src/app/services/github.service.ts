import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, shareReplay } from 'rxjs/operators';

export interface GitHubUser {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
  topics?: string[];
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

@Injectable({
  providedIn: 'root'
})
export class GitHubService {
  readonly username = 'KalanaMW';

  private user$?: Observable<GitHubUser | null>;
  private repos$?: Observable<GitHubRepo[]>;
  private contributions$?: Observable<ContributionResponse | null>;

  constructor(private http: HttpClient) {}

  getUser(): Observable<GitHubUser | null> {
    if (!this.user$) {
      this.user$ = this.http
        .get<GitHubUser>(`https://api.github.com/users/${this.username}`)
        .pipe(
          catchError(() => of(null)),
          shareReplay(1)
        );
    }
    return this.user$;
  }

  getRepos(): Observable<GitHubRepo[]> {
    if (!this.repos$) {
      this.repos$ = this.http
        .get<GitHubRepo[]>(
          `https://api.github.com/users/${this.username}/repos?per_page=100&sort=updated`
        )
        .pipe(
          map(repos => (Array.isArray(repos) ? repos : [])),
          catchError(() => of([])),
          shareReplay(1)
        );
    }
    return this.repos$;
  }

  getContributions(): Observable<ContributionResponse | null> {
    if (!this.contributions$) {
      this.contributions$ = this.http
        .get<ContributionResponse>(
          `https://github-contributions-api.jogruber.de/v4/${this.username}?y=last`
        )
        .pipe(
          catchError(() => of(null)),
          shareReplay(1)
        );
    }
    return this.contributions$;
  }

  matchRepo(repos: GitHubRepo[], keywords: string[]): GitHubRepo | undefined {
    const normalized = keywords.map(k => k.toLowerCase());
    return repos.find(repo => {
      const hay = `${repo.name} ${repo.description || ''}`.toLowerCase();
      return normalized.some(k => hay.includes(k));
    });
  }
}

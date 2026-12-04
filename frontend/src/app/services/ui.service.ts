import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { CONTACT_EMAIL } from '../data/socials.data';

export interface ScrollNavEvent {
  sectionId: string;
  duration: number;
}

@Injectable({
  providedIn: 'root'
})
export class UiService {
  private spotlightOpen = new BehaviorSubject<boolean>(false);
  readonly spotlightOpen$ = this.spotlightOpen.asObservable();

  private toastMessage = new BehaviorSubject<string | null>(null);
  readonly toastMessage$ = this.toastMessage.asObservable();

  private programmaticNav = new Subject<ScrollNavEvent | null>();
  readonly programmaticNav$ = this.programmaticNav.asObservable();

  private toastTimer?: ReturnType<typeof setTimeout>;
  private activeScrollRaf?: number;
  private cancelListeners?: () => void;

  constructor(private ngZone: NgZone) {}

  openSpotlight() {
    this.spotlightOpen.next(true);
  }

  closeSpotlight() {
    this.spotlightOpen.next(false);
  }

  toggleSpotlight() {
    this.spotlightOpen.next(!this.spotlightOpen.value);
  }

  showToast(message: string, durationMs = 2600) {
    this.toastMessage.next(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastMessage.next(null);
    }, durationMs);
  }

  async copyEmail(): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const input = document.createElement('textarea');
        input.value = CONTACT_EMAIL;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      this.showToast(`Email copied — ${CONTACT_EMAIL}`);
    } catch {
      this.showToast(CONTACT_EMAIL);
    }
  }

  cancelSmoothScroll() {
    if (this.activeScrollRaf !== undefined) {
      cancelAnimationFrame(this.activeScrollRaf);
      this.activeScrollRaf = undefined;
    }
    this.cancelListeners?.();
    this.cancelListeners = undefined;
  }

  /**
   * Custom 60/120fps eased smooth scroll running outside NgZone for buttery-smooth
   * frames in Chrome & Safari. Short jumps stay short and gentle; longer jumps
   * scroll briskly yet visibly across intermediate sections without flashing.
   * Returns the scroll duration in ms so the navbar indicator can glide in sync.
   */
  scrollToSection(sectionId: string, onComplete?: () => void): number {
    const element = document.getElementById(sectionId);
    if (!element) {
      onComplete?.();
      return 0;
    }

    this.cancelSmoothScroll();

    const headerOffset = 74;
    const startY = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = Math.min(
      maxScroll,
      Math.max(0, Math.round(element.getBoundingClientRect().top + startY - headerOffset))
    );
    const distance = targetY - startY;
    const absDistance = Math.abs(distance);

    if (absDistance < 2) {
      window.scrollTo(0, targetY);
      this.programmaticNav.next(null);
      onComplete?.();
      return 0;
    }

    // Sub-linear duration curve:
    // ~400px -> ~470ms, ~900px -> ~585ms, ~2600px -> ~825ms, ~4600px -> ~1020ms, ~7800px -> ~1255ms
    // Short distances finish softly & quickly; long distances sweep faster while still smoothly scrolling.
    const duration = Math.round(Math.min(1300, Math.max(420, 240 + Math.sqrt(absDistance) * 11.5)));

    // Notify header so the navbar green bar glides in sync even when triggered from Spotlight/Footer/Hero
    this.programmaticNav.next({ sectionId, duration });

    // Smooth cubic ease-in-out: gentle start, steady readable mid-scroll (1.5x peak vs 3.1x quintic flash), soft landing
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const finish = () => {
      this.activeScrollRaf = undefined;
      this.cancelListeners?.();
      this.cancelListeners = undefined;
      this.ngZone.run(() => {
        this.programmaticNav.next(null);
        onComplete?.();
      });
    };

    const abortOnUserInput = () => {
      this.cancelSmoothScroll();
      this.ngZone.run(() => {
        this.programmaticNav.next(null);
        onComplete?.();
      });
    };

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('wheel', abortOnUserInput, { passive: true, once: true });
      window.addEventListener('touchstart', abortOnUserInput, { passive: true, once: true });
      this.cancelListeners = () => {
        window.removeEventListener('wheel', abortOnUserInput);
        window.removeEventListener('touchstart', abortOnUserInput);
      };

      let startTime: number | null = null;

      const step = (now: number) => {
        if (startTime === null) {
          startTime = now;
        }
        const elapsed = Math.max(0, now - startTime);
        const progress = Math.min(1, elapsed / duration);
        const nextY = progress < 1 ? startY + distance * easeInOutCubic(progress) : targetY;
        window.scrollTo(0, nextY);

        if (progress < 1) {
          this.activeScrollRaf = requestAnimationFrame(step);
        } else {
          finish();
        }
      };

      this.activeScrollRaf = requestAnimationFrame(step);
    });

    return duration;
  }
}

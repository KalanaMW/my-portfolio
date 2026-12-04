import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CONTACT_EMAIL } from '../data/socials.data';

@Injectable({
  providedIn: 'root'
})
export class UiService {
  private spotlightOpen = new BehaviorSubject<boolean>(false);
  readonly spotlightOpen$ = this.spotlightOpen.asObservable();

  private toastMessage = new BehaviorSubject<string | null>(null);
  readonly toastMessage$ = this.toastMessage.asObservable();

  private toastTimer?: ReturnType<typeof setTimeout>;
  private activeScrollRaf?: number;
  private cancelListeners?: () => void;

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
   * Custom 60/120fps eased smooth scroll that feels buttery in Safari & Chrome
   * without fighting CSS scroll-behavior, and cancels immediately on user input.
   */
  scrollToSection(sectionId: string, onComplete?: () => void) {
    const element = document.getElementById(sectionId);
    if (!element) {
      onComplete?.();
      return;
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

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || Math.abs(distance) < 4) {
      window.scrollTo(0, targetY);
      onComplete?.();
      return;
    }

    // Scale duration proportionally with distance (420ms - 820ms) for consistent Apple feel
    const duration = Math.min(820, Math.max(420, Math.abs(distance) * 0.34));
    const startTime = performance.now();

    // Smooth quintic ease-in-out
    const easeInOutQuint = (t: number) =>
      t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

    const abortOnUserInput = () => {
      this.cancelSmoothScroll();
      onComplete?.();
    };

    window.addEventListener('wheel', abortOnUserInput, { passive: true, once: true });
    window.addEventListener('touchstart', abortOnUserInput, { passive: true, once: true });
    this.cancelListeners = () => {
      window.removeEventListener('wheel', abortOnUserInput);
      window.removeEventListener('touchstart', abortOnUserInput);
    };

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const currentY = startY + distance * easeInOutQuint(progress);
      window.scrollTo(0, currentY);

      if (progress < 1) {
        this.activeScrollRaf = requestAnimationFrame(step);
      } else {
        this.activeScrollRaf = undefined;
        this.cancelListeners?.();
        this.cancelListeners = undefined;
        onComplete?.();
      }
    };

    this.activeScrollRaf = requestAnimationFrame(step);
  }
}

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

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({
        top: Math.max(0, offsetTop),
        behavior: 'smooth'
      });
    }
  }
}

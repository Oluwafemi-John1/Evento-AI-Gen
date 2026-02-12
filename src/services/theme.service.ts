
import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  isDarkMode = signal<boolean>(false);
  private platformId = inject(PLATFORM_ID);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      // Check system preference or saved state could go here
      // For now default to light mode but respect system if we wanted
      // const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      // this.isDarkMode.set(prefersDark);
    }

    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        const html = document.documentElement;
        if (this.isDarkMode()) {
          html.classList.add('dark');
        } else {
          html.classList.remove('dark');
        }
      }
    });
  }

  toggleTheme() {
    this.isDarkMode.update(dark => !dark);
  }
}

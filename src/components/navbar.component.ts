
import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="fixed top-0 w-full z-50 glass-effect border-b border-gray-200 dark:border-white/10 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div class="w-8 h-8 rounded bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">
              E
            </div>
            <span class="font-bold text-2xl tracking-tight text-slate-900 dark:text-white">Evento</span>
          </div>

          <!-- Desktop Menu -->
          <div class="hidden md:flex space-x-8 items-center">
            <a class="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer">Features</a>
            <a class="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer">Solutions</a>
            <a class="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer">Pricing</a>
            <a class="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer">Resources</a>
          </div>

          <!-- CTA Buttons -->
          <div class="hidden md:flex items-center space-x-4">
             <button (click)="themeService.toggleTheme()" class="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                @if (themeService.isDarkMode()) {
                    <span class="material-icons-round">light_mode</span>
                } @else {
                    <span class="material-icons-round">dark_mode</span>
                }
            </button>
            <a class="text-sm font-semibold text-slate-900 dark:text-white hover:text-primary transition-colors cursor-pointer">Log in</a>
            <a class="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 transform hover:-translate-y-0.5 cursor-pointer">
              Get Started
            </a>
          </div>

          <!-- Mobile menu button -->
          <div class="md:hidden flex items-center gap-4">
             <button (click)="themeService.toggleTheme()" class="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                @if (themeService.isDarkMode()) {
                    <span class="material-icons-round">light_mode</span>
                } @else {
                    <span class="material-icons-round">dark_mode</span>
                }
            </button>
            <button (click)="toggleMobileMenu()" class="text-slate-600 dark:text-slate-300 hover:text-primary focus:outline-none">
              <span class="material-icons-round text-3xl">{{ isMobileMenuOpen() ? 'close' : 'menu' }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu Dropdown -->
      @if (isMobileMenuOpen()) {
        <div class="md:hidden glass-effect border-t border-gray-100 dark:border-white/5">
            <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                <a class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-white hover:text-primary hover:bg-slate-50 dark:hover:bg-white/5">Features</a>
                <a class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-white hover:text-primary hover:bg-slate-50 dark:hover:bg-white/5">Solutions</a>
                <a class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-white hover:text-primary hover:bg-slate-50 dark:hover:bg-white/5">Pricing</a>
                <a class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-white hover:text-primary hover:bg-slate-50 dark:hover:bg-white/5">Resources</a>
                <div class="mt-4 pt-4 border-t border-gray-100 dark:border-white/10 flex flex-col gap-3 px-3">
                    <a class="text-center w-full block font-semibold text-slate-900 dark:text-white hover:text-primary">Log in</a>
                    <a class="text-center w-full block px-5 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-hover shadow-lg shadow-primary/30">
                    Get Started
                    </a>
                </div>
            </div>
        </div>
      }
    </nav>
  `
})
export class NavbarComponent {
  isMobileMenuOpen = signal(false);
  themeService = inject(ThemeService);

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }
}

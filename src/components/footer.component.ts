
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-white dark:bg-background-dark border-t border-slate-200 dark:border-white/10 pt-16 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div class="col-span-2 md:col-span-1">
            <div class="flex items-center gap-2 mb-4">
              <div class="w-6 h-6 rounded bg-primary flex items-center justify-center text-white font-bold text-xs">E</div>
              <span class="font-bold text-xl text-slate-900 dark:text-white">Evento</span>
            </div>
            <p class="text-sm text-slate-500 dark:text-slate-400 mb-4">
              Making professional events professional and parties unforgettable.
            </p>
            <div class="flex space-x-4">
              <a class="text-slate-400 hover:text-primary transition-colors cursor-pointer"><span class="material-icons-round">facebook</span></a>
              <a class="text-slate-400 hover:text-primary transition-colors cursor-pointer"><span class="material-icons-round">smart_display</span></a>
              <a class="text-slate-400 hover:text-primary transition-colors cursor-pointer"><span class="material-icons-round">photo_camera</span></a>
            </div>
          </div>
          <div>
            <h4 class="font-bold text-slate-900 dark:text-white mb-4">Product</h4>
            <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a class="hover:text-primary cursor-pointer">Ticketing</a></li>
              <li><a class="hover:text-primary cursor-pointer">Networking</a></li>
              <li><a class="hover:text-primary cursor-pointer">Virtual Events</a></li>
              <li><a class="hover:text-primary cursor-pointer">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-slate-900 dark:text-white mb-4">Resources</h4>
            <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a class="hover:text-primary cursor-pointer">Blog</a></li>
              <li><a class="hover:text-primary cursor-pointer">Help Center</a></li>
              <li><a class="hover:text-primary cursor-pointer">Event Ideas</a></li>
              <li><a class="hover:text-primary cursor-pointer">Developers</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-slate-900 dark:text-white mb-4">Company</h4>
            <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a class="hover:text-primary cursor-pointer">About</a></li>
              <li><a class="hover:text-primary cursor-pointer">Careers</a></li>
              <li><a class="hover:text-primary cursor-pointer">Legal</a></li>
              <li><a class="hover:text-primary cursor-pointer">Contact</a></li>
            </ul>
          </div>
        </div>
        <div class="border-t border-slate-200 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-sm text-slate-500">© 2024 Evento Inc. All rights reserved.</p>
          <div class="flex space-x-6 text-sm text-slate-500">
            <a class="hover:text-slate-900 dark:hover:text-white cursor-pointer">Privacy Policy</a>
            <a class="hover:text-slate-900 dark:hover:text-white cursor-pointer">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}

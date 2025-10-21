import { Component, OnInit } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LanguageService, Language } from '../../services/language.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule, TranslatePipe],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit {
  mobileOpen = false;
  languages: Language[] = [];
  currentLanguage: string = 'en';
  isRTL: boolean = false;
  translationsLoaded: boolean = false;
  currentRoute: string = '';

  constructor(
    private languageService: LanguageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.languages = this.languageService.languages;

    // Track current route
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentRoute = event.url;
      });

    // Initialize current route
    this.currentRoute = this.router.url;

    // Wait for translations to be loaded
    this.languageService.translationsLoaded$.subscribe(loaded => {
      this.translationsLoaded = loaded;
      if (loaded) {
        this.currentLanguage = this.languageService.getCurrentLanguage();
        this.isRTL = this.languageService.isRTL();
      }
    });

    this.languageService.currentLanguage$.subscribe(lang => {
      this.currentLanguage = lang;
      this.isRTL = this.languageService.isRTL();
    });
  }

  toggleLanguage(): void {
    const newLanguage = this.currentLanguage === 'en' ? 'ar' : 'en';
    this.languageService.setLanguage(newLanguage);
  }

  setLanguage(languageCode: string): void {
    this.languageService.setLanguage(languageCode);
    this.mobileOpen = false; // Close mobile menu when language changes
  }

  isActiveRoute(route: string): boolean {
    if (route === '/' && this.currentRoute === '/') {
      return true;
    }
    if (route !== '/' && this.currentRoute.startsWith(route)) {
      return true;
    }
    return false;
  }
}



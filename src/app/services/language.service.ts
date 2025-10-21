import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Language {
  code: string;
  name: string;
  direction: 'ltr' | 'rtl';
}

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject = new BehaviorSubject<string>('en');
  private translationsSubject = new BehaviorSubject<any>({});
  private translationsLoadedSubject = new BehaviorSubject<boolean>(false);
  
  public currentLanguage$ = this.currentLanguageSubject.asObservable();
  public translations$ = this.translationsSubject.asObservable();
  public translationsLoaded$ = this.translationsLoadedSubject.asObservable();
  
  private translations: { [key: string]: any } = {};
  
  public readonly languages: Language[] = [
    { code: 'en', name: 'English', direction: 'ltr' },
    { code: 'ar', name: 'العربية', direction: 'rtl' }
  ];
  
  constructor() {
    this.loadTranslations();
  }
  
  private async loadTranslations(): Promise<void> {
    try {
      // Load English translations
      const enResponse = await fetch('/i18n/en.json');
      this.translations['en'] = await enResponse.json();
      
      // Load Arabic translations
      const arResponse = await fetch('/i18n/ar.json');
      this.translations['ar'] = await arResponse.json();
      
      // Mark translations as loaded
      this.translationsLoadedSubject.next(true);
      
      // Set initial language
      const savedLanguage = localStorage.getItem('language') || 'en';
      this.setLanguage(savedLanguage);
    } catch (error) {
      console.error('Error loading translations:', error);
      // Fallback to English with empty translations
      this.translations['en'] = {};
      this.translations['ar'] = {};
      this.translationsLoadedSubject.next(true);
      this.setLanguage('en');
    }
  }
  
  public setLanguage(languageCode: string): void {
    if (this.translations[languageCode]) {
      this.currentLanguageSubject.next(languageCode);
      this.translationsSubject.next(this.translations[languageCode]);
      localStorage.setItem('language', languageCode);
      
      // Update document direction
      const language = this.languages.find(lang => lang.code === languageCode);
      if (language) {
        document.documentElement.dir = language.direction;
        document.documentElement.lang = languageCode;
      }
    }
  }
  
  public getCurrentLanguage(): string {
    return this.currentLanguageSubject.value;
  }
  
  public getCurrentDirection(): 'ltr' | 'rtl' {
    const currentLang = this.getCurrentLanguage();
    const language = this.languages.find(lang => lang.code === currentLang);
    return language?.direction || 'ltr';
  }
  
  public translate(key: string, params?: { [key: string]: string | number }): string {
    const translations = this.translationsSubject.value;
    const keys = key.split('.');
    let value: any = translations;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    if (typeof value === 'string') {
      // Replace parameters if provided
      if (params) {
        for (const [paramKey, paramValue] of Object.entries(params)) {
          value = value.replace(`{{${paramKey}}}`, String(paramValue));
        }
      }
      return value;
    }
    
    return key; // Return key if value is not a string
  }
  
  public getTranslations(): Observable<any> {
    return this.translations$;
  }
  
  public isRTL(): boolean {
    return this.getCurrentDirection() === 'rtl';
  }
}

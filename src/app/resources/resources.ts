import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../services/language.service';
import { TranslatePipe } from '../pipes/translate.pipe';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  pages: string;
  downloads: string;
}

interface Category {
  label: string;
  value: string;
  arabicLabel?: string;
}

interface QuickTool {
  id: string;
  title: string;
  description: string;
  type: string;
  iconPath: string;
  arabicTitle?: string;
  arabicDescription?: string;
}

interface Recognition {
  id: string;
  title: string;
  description: string;
  type: string;
  location: string;
  iconPath: string;
}

@Component({
  selector: 'app-resources',
  imports: [CommonModule, FormsModule, RouterModule, TranslatePipe],
  templateUrl: './resources.html',
  styleUrl: './resources.scss'
})
export class Resources implements OnInit {
  // Language support
  isRTL: boolean = false;
  translationsLoaded: boolean = false;
  
  // Search and filtering
  searchTerm: string = '';
  selectedCategory: string = 'all';
  isLoading: boolean = false;
  emailAddress: string = '';

  // Categories for filtering
  categories: Category[] = [
    { label: 'All Resources', value: 'all' },
    { label: 'Industry Reports', value: 'reports' },
    { label: 'Implementation Guides', value: 'guides' },
    { label: 'Interactive Tools', value: 'tools' },
    { label: 'Video Content', value: 'videos' },
    { label: 'Webinars', value: 'webinars' }
  ];

  // Quick access tools
  quickTools: QuickTool[] = [
    {
      id: 'roi-calculator',
      title: 'ROI Calculator',
      description: 'Calculate potential returns',
      type: 'calculator',
      iconPath: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
    },
    {
      id: 'readiness-assessment',
      title: 'Readiness Assessment',
      description: 'Evaluate your current state',
      type: 'assessment',
      iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
    },
    {
      id: 'strategy-template',
      title: 'Strategy Template',
      description: 'Download planning framework',
      type: 'template',
      iconPath: 'M13 10V3L4 14h7v7l9-11h-7z'
    }
  ];

  // Resources data
  resources: Resource[] = [
    {
      id: 'ai-revolution-report',
      title: 'The AI Revolution: Enterprise Adoption Patterns',
      description: 'Comprehensive analysis of AI implementation across Fortune 500 companies, including success metrics and common pitfalls.',
      category: 'reports',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      pages: '32 pages',
      downloads: '1.8K downloads'
    },
    {
      id: 'digital-transformation-guide',
      title: 'Digital Transformation: Step-by-Step Roadmap',
      description: 'Practical guide with templates, checklists, and proven methodologies for successful digital transformation initiatives.',
      category: 'guides',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
      pages: 'Guide + Templates',
      downloads: '2.1K downloads'
    },
    {
      id: 'performance-assessment',
      title: 'Performance Optimization Assessment',
      description: 'Interactive assessment tool that benchmarks your current performance against industry standards and identifies improvement opportunities.',
      category: 'tools',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop&ixlib=rb-4.0.3',
      pages: '15 min assessment',
      downloads: '3.2K users'
    },
    {
      id: 'client-success-videos',
      title: 'Client Success Stories: Behind the Scenes',
      description: 'Exclusive video interviews with clients sharing their transformation journey, challenges overcome, and results achieved.',
      category: 'videos',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      pages: '5 episodes',
      downloads: '8.5K views'
    },
    {
      id: 'future-proofing-webinar',
      title: 'Future-Proofing Your Business: 2025 Strategies',
      description: 'Join our CEO and industry experts for an exclusive discussion on emerging trends and strategic planning for the year ahead.',
      category: 'webinars',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
      pages: 'Jan 25, 2025',
      downloads: '245 registered'
    },
    {
      id: 'change-management-framework',
      title: 'Change Management: The Complete Framework',
      description: 'Comprehensive framework for managing organizational change, including stakeholder mapping, communication templates, and success metrics.',
      category: 'guides',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
      pages: 'Framework + Tools',
      downloads: '1.5K downloads'
    }
  ];

  // Visible resources (filtered)
  visibleResources: Resource[] = [...this.resources];

  // Recognition data
  recognitions: Recognition[] = [
    {
      id: 'keynote-speaker',
      title: 'Keynote Speaker',
      description: 'Featured keynote at TechSummit 2024: "The Future of Digital Transformation"',
      type: 'speaking',
      location: 'San Francisco, CA',
      iconPath: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z'
    },
    {
      id: 'industry-publication',
      title: 'Industry Publication',
      description: 'Featured article in Harvard Business Review: "Scaling Innovation in Enterprise"',
      type: 'publication',
      location: '50K+ views',
      iconPath: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z'
    },
    {
      id: 'industry-award',
      title: 'Industry Award',
      description: '"Innovation Leader of the Year" - Business Excellence Awards 2024',
      type: 'award',
      location: 'December 2024',
      iconPath: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z'
    }
  ];

  constructor(private languageService: LanguageService) {
    this.filterResources();
  }

  ngOnInit(): void {
    // Wait for translations to be loaded
    this.languageService.translationsLoaded$.subscribe(loaded => {
      this.translationsLoaded = loaded;
      if (loaded) {
        this.isRTL = this.languageService.isRTL();
      }
    });
    
    this.languageService.currentLanguage$.subscribe(() => {
      this.isRTL = this.languageService.isRTL();
    });
  }

  // Filter resources based on category and search term
  filterResources(): void {
    this.visibleResources = this.resources.filter(resource => {
      const categoryMatch = this.selectedCategory === 'all' || resource.category === this.selectedCategory;
      const searchMatch = !this.searchTerm || 
        resource.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        resource.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return categoryMatch && searchMatch;
    });
  }

  // Select category filter
  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filterResources();
  }

  // Get category color class
  getCategoryColorClass(category: string): string {
    const colorClasses: { [key: string]: string } = {
      'reports': 'text-cyan-600',
      'guides': 'text-indigo-600',
      'tools': 'text-blue-600',
      'videos': 'text-green-600',
      'webinars': 'text-yellow-600'
    };
    return colorClasses[category] || 'text-gray-600';
  }

  // Get action text based on category
  getActionText(category: string): string {
    const actionTexts: { [key: string]: string } = {
      'reports': 'Download Report',
      'guides': 'Get Guide',
      'tools': 'Start Assessment',
      'videos': 'Watch Series',
      'webinars': 'Register Now'
    };
    return actionTexts[category] || 'Download';
  }

  // Get tool background class
  getToolBgClass(type: string): string {
    const bgClasses: { [key: string]: string } = {
      'calculator': 'bg-cyan-100',
      'assessment': 'bg-indigo-100',
      'template': 'bg-blue-100'
    };
    return bgClasses[type] || 'bg-gray-100';
  }

  // Get tool icon class
  getToolIconClass(type: string): string {
    const iconClasses: { [key: string]: string } = {
      'calculator': 'text-cyan-600',
      'assessment': 'text-indigo-600',
      'template': 'text-blue-600'
    };
    return iconClasses[type] || 'text-gray-600';
  }

  // Get recognition background class
  getRecognitionBgClass(type: string): string {
    const bgClasses: { [key: string]: string } = {
      'speaking': 'bg-cyan-400',
      'publication': 'bg-indigo-400',
      'award': 'bg-green-400'
    };
    return bgClasses[type] || 'bg-gray-400';
  }

  // Download resource
  downloadResource(resourceId: string): void {
    console.log('Downloading resource:', resourceId);
    // In a real application, this would trigger a download or redirect to the resource
    alert(`Downloading resource: ${resourceId}`);
  }

  // Open tool
  openTool(tool: QuickTool): void {
    console.log('Opening tool:', tool.title);
    // In a real application, this would open the tool or redirect to it
    alert(`Opening tool: ${tool.title}`);
  }

  // Load more resources
  loadMoreResources(): void {
    this.isLoading = true;
    // Simulate loading more resources
    setTimeout(() => {
      this.isLoading = false;
      // In a real application, this would load additional resources from an API
      console.log('Loading more resources...');
    }, 2000);
  }

  // Subscribe to newsletter
  subscribeNewsletter(event: Event): void {
    event.preventDefault();
    if (this.emailAddress) {
      console.log('Subscribing email:', this.emailAddress);
      // In a real application, this would submit the email to a newsletter service
      alert(`Thank you for subscribing with email: ${this.emailAddress}`);
      this.emailAddress = '';
    }
  }
}

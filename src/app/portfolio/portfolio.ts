import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../services/language.service';
import { TranslatePipe } from '../pipes/translate.pipe';

interface CaseStudy {
  id: number;
  title: string;
  description: string;
  industry: string;
  service: string;
  size: string;
  complexity: string;
  image: string;
  results: {
    roi: string;
    timeline: string;
    satisfaction: string;
  };
  testimonial: {
    quote: string;
    author: string;
  };
}

@Component({
  selector: 'app-portfolio',
  imports: [CommonModule, FormsModule, RouterModule, TranslatePipe],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss'
})
export class Portfolio implements OnInit {
  // Language support
  isRTL: boolean = false;
  translationsLoaded: boolean = false;
  
  // Filter properties
  selectedIndustry: string = 'all';
  selectedService: string = 'all';
  selectedSize: string = 'all';
  selectedComplexity: string = 'all';

  // Case studies data
  caseStudies: CaseStudy[] = [
    {
      id: 1,
      title: "SaaS Startup's Market Expansion Strategy",
      description: "Helped a promising SaaS startup scale from $1M to $10M ARR through strategic market positioning and operational optimization.",
      industry: "technology",
      service: "strategy",
      size: "growth",
      complexity: "complex",
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",
      results: {
        roi: "900%",
        timeline: "6 Months",
        satisfaction: "85%"
      },
      testimonial: {
        quote: "Their strategic insights transformed our entire go-to-market approach.",
        author: "Mike Rodriguez, CEO"
      }
    },
    {
      id: 2,
      title: "Hospital Network Digital Integration",
      description: "Unified 15 hospital locations under a single digital ecosystem, improving patient care and operational efficiency.",
      industry: "healthcare",
      service: "implementation",
      size: "enterprise",
      complexity: "enterprise",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      results: {
        roi: "45%",
        timeline: "12 Months",
        satisfaction: "99.9%"
      },
      testimonial: {
        quote: "Patient satisfaction scores increased by 40% post-implementation.",
        author: "Dr. Lisa Park, CTO"
      }
    },
    {
      id: 3,
      title: "AI-Powered Risk Management System",
      description: "Implemented machine learning algorithms to reduce financial risk exposure while improving decision-making speed.",
      industry: "finance",
      service: "optimization",
      size: "enterprise",
      complexity: "complex",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",
      results: {
        roi: "75%",
        timeline: "90%",
        satisfaction: "$25M"
      },
      testimonial: {
        quote: "The AI system has revolutionized our risk assessment capabilities.",
        author: "James Wilson, CFO"
      }
    },
    {
      id: 4,
      title: "Omnichannel Retail Experience",
      description: "Created seamless online-offline integration for a growing retail chain, boosting customer satisfaction and sales.",
      industry: "retail",
      service: "transformation",
      size: "growth",
      complexity: "standard",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop&ixlib=rb-4.0.3",
      results: {
        roi: "180%",
        timeline: "4 Months",
        satisfaction: "92%"
      },
      testimonial: {
        quote: "Our customers now enjoy a truly unified shopping experience.",
        author: "Emma Thompson, VP Marketing"
      }
    },
    {
      id: 5,
      title: "Supply Chain Optimization Initiative",
      description: "Redesigned global supply chain operations, reducing costs while improving delivery times and quality control.",
      industry: "manufacturing",
      service: "strategy",
      size: "enterprise",
      complexity: "enterprise",
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",
      results: {
        roi: "35%",
        timeline: "50%",
        satisfaction: "99.5%"
      },
      testimonial: {
        quote: "Our supply chain is now our competitive advantage.",
        author: "Robert Kim, COO"
      }
    },
    {
      id: 6,
      title: "Startup MVP to Market Leader",
      description: "Guided a tech startup from MVP to market leadership through strategic product development and scaling operations.",
      industry: "technology",
      service: "implementation",
      size: "startup",
      complexity: "standard",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",
      results: {
        roi: "1200%",
        timeline: "18 Months",
        satisfaction: "$15M"
      },
      testimonial: {
        quote: "They helped us scale beyond our wildest dreams.",
        author: "Alex Chen, Founder"
      }
    }
  ];

  // Visible case studies (filtered)
  visibleCaseStudies: CaseStudy[] = [...this.caseStudies];

  constructor(private languageService: LanguageService) {
    this.filterCaseStudies();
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

  // Filter case studies based on selected criteria
  filterCaseStudies(): void {
    this.visibleCaseStudies = this.caseStudies.filter(study => {
      const industryMatch = this.selectedIndustry === 'all' || study.industry === this.selectedIndustry;
      const serviceMatch = this.selectedService === 'all' || study.service === this.selectedService;
      const sizeMatch = this.selectedSize === 'all' || study.size === this.selectedSize;
      const complexityMatch = this.selectedComplexity === 'all' || study.complexity === this.selectedComplexity;

      return industryMatch && serviceMatch && sizeMatch && complexityMatch;
    });
  }

  // Reset all filters
  resetFilters(): void {
    this.selectedIndustry = 'all';
    this.selectedService = 'all';
    this.selectedSize = 'all';
    this.selectedComplexity = 'all';
    this.filterCaseStudies();
  }

  // Get category badge class based on industry
  getCategoryBadgeClass(industry: string): string {
    const badgeClasses: { [key: string]: string } = {
      'technology': 'bg-cyan-600',
      'healthcare': 'bg-indigo-600',
      'finance': 'bg-blue-600',
      'retail': 'bg-green-600',
      'manufacturing': 'bg-cyan-600'
    };
    return badgeClasses[industry] || 'bg-gray-600';
  }

  // Get quote background class based on industry
  getQuoteBgClass(industry: string): string {
    const quoteClasses: { [key: string]: string } = {
      'technology': 'bg-cyan-50',
      'healthcare': 'bg-indigo-50',
      'finance': 'bg-blue-50',
      'retail': 'bg-green-50',
      'manufacturing': 'bg-cyan-50'
    };
    return quoteClasses[industry] || 'bg-gray-50';
  }

  // Get quote cite class based on industry
  getQuoteCiteClass(industry: string): string {
    const citeClasses: { [key: string]: string } = {
      'technology': 'text-cyan-600',
      'healthcare': 'text-indigo-600',
      'finance': 'text-blue-600',
      'retail': 'text-green-600',
      'manufacturing': 'text-cyan-600'
    };
    return citeClasses[industry] || 'text-gray-600';
  }

  // Open case study (placeholder for future implementation)
  openCaseStudy(study: CaseStudy): void {
    console.log('Opening case study:', study.title);
    // In a real application, this would navigate to a detailed case study page
    alert(`Opening full case study: "${study.title}"`);
  }

  // Load more case studies (placeholder for future implementation)
  loadMoreCaseStudies(): void {
    console.log('Loading more case studies...');
    // In a real application, this would load additional case studies from an API
    alert('More case studies would be loaded here in a real application.');
  }
}

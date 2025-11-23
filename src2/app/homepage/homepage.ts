import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../services/language.service';
import { TranslatePipe } from '../pipes/translate.pipe';

interface Service {
  id: string;
  title: string;
  description: string;
  type: string;
  iconPath: string;
  successStory: string;
  metric: string;
}

interface Differentiator {
  id: string;
  title: string;
  description: string;
  type: string;
  image: string;
  features: string[];
  testimonial: string;
  testimonialAuthor: string;
}

interface CaseStudyMetric {
  id: string;
  value: string;
  label: string;
  type: string;
}

interface Insight {
  id: string;
  title: string;
  description: string;
  type: string;
  badge: string;
  image: string;
  actionText: string;
}

@Component({
  selector: 'app-homepage',
  imports: [CommonModule, RouterModule, TranslatePipe],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss'
})
export class Homepage implements OnInit {
  isRTL: boolean = false;
  translationsLoaded: boolean = false;

  constructor(private languageService: LanguageService) {}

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
  // Services data
  services: Service[] = [
    {
      id: 'strategy',
      title: 'Strategic Planning',
      description: 'Data-driven strategies that align with your business objectives and market opportunities.',
      type: 'strategy',
      iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
      successStory: 'Increased market share by 45% through strategic repositioning',
      metric: 'ROI: +280%'
    },
    {
      id: 'implementation',
      title: 'Implementation',
      description: 'Seamless execution with agile methodologies and continuous optimization.',
      type: 'implementation',
      iconPath: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
      successStory: 'Reduced operational costs by 35% through process optimization',
      metric: 'Timeline: 3 months ahead'
    },
    {
      id: 'optimization',
      title: 'Optimization',
      description: 'Continuous improvement through data analytics and performance monitoring.',
      type: 'optimization',
      iconPath: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
      successStory: 'Improved efficiency by 60% through AI-driven optimization',
      metric: 'Performance: +150%'
    }
  ];

  // Differentiators data
  differentiators: Differentiator[] = [
    {
      id: 'methodology',
      title: 'Proven Methodology',
      description: 'Our systematic approach has delivered consistent results across 250+ projects, with a 98% success rate.',
      type: 'methodology',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
      features: [
        '5-phase implementation framework',
        'Risk mitigation protocols',
        'Continuous quality assurance'
      ],
      testimonial: 'Their methodology transformed our entire operation. Results exceeded expectations by 40%.',
      testimonialAuthor: 'Fortune 500 CEO'
    },
    {
      id: 'innovation',
      title: 'Innovative Thinking',
      description: 'We combine cutting-edge technology with creative problem-solving to deliver breakthrough solutions.',
      type: 'innovation',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
      features: [
        'AI-powered analytics integration',
        'Design thinking workshops',
        'Emerging technology adoption'
      ],
      testimonial: 'They didn\'t just solve our problem—they reimagined our entire approach to innovation.',
      testimonialAuthor: 'Tech Startup Founder'
    },
    {
      id: 'partnership',
      title: 'Partnership Approach',
      description: 'We become an extension of your team, ensuring knowledge transfer and long-term success.',
      type: 'partnership',
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      features: [
        'Dedicated account management',
        '24/7 support availability',
        'Ongoing optimization reviews'
      ],
      testimonial: 'More than a vendor—they\'re true partners invested in our long-term success.',
      testimonialAuthor: 'Enterprise Director'
    }
  ];

  // Case study metrics
  caseStudyMetrics: CaseStudyMetric[] = [
    {
      id: 'roi',
      value: '340%',
      label: 'ROI Increase',
      type: 'roi'
    },
    {
      id: 'cost',
      value: '65%',
      label: 'Cost Reduction',
      type: 'cost'
    },
    {
      id: 'timeline',
      value: '8 Months',
      label: 'Implementation',
      type: 'timeline'
    },
    {
      id: 'adoption',
      value: '95%',
      label: 'Employee Adoption',
      type: 'adoption'
    }
  ];

  // Insights data
  insights: Insight[] = [
    {
      id: 'ai-revolution',
      title: 'The AI Revolution: How Smart Businesses Are Adapting',
      description: 'Discover how leading companies are leveraging AI to transform operations and drive unprecedented growth.',
      type: 'trending',
      badge: 'TRENDING NOW',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
      actionText: 'Read More'
    },
    {
      id: 'digital-transformation',
      title: 'Digital Transformation: A Complete Roadmap for 2025',
      description: 'Your comprehensive guide to navigating digital transformation challenges and opportunities.',
      type: 'guide',
      badge: 'STRATEGY GUIDE',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      actionText: 'Download Guide'
    },
    {
      id: 'performance-optimization',
      title: 'Performance Optimization: Industry Benchmarks 2025',
      description: 'Exclusive research on performance metrics and optimization strategies across industries.',
      type: 'research',
      badge: 'RESEARCH REPORT',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop&ixlib=rb-4.0.3',
      actionText: 'Access Report'
    }
  ];

  // Get service icon background class
  getServiceIconBgClass(type: string): string {
    const bgClasses: { [key: string]: string } = {
      'strategy': 'bg-blue-100 group-hover:bg-blue-600',
      'implementation': 'bg-cyan-100 group-hover:bg-cyan-600',
      'optimization': 'bg-indigo-100 group-hover:bg-indigo-600'
    };
    return bgClasses[type] || 'bg-gray-100 group-hover:bg-gray-600';
  }

  // Get service icon class
  getServiceIconClass(type: string): string {
    const iconClasses: { [key: string]: string } = {
      'strategy': 'text-blue-600',
      'implementation': 'text-cyan-600',
      'optimization': 'text-indigo-600'
    };
    return iconClasses[type] || 'text-gray-600';
  }

  // Get service highlight background class
  getServiceHighlightBgClass(type: string): string {
    const bgClasses: { [key: string]: string } = {
      'strategy': 'bg-blue-50',
      'implementation': 'bg-cyan-50',
      'optimization': 'bg-indigo-50'
    };
    return bgClasses[type] || 'bg-gray-50';
  }

  // Get service metric class
  getServiceMetricClass(type: string): string {
    const metricClasses: { [key: string]: string } = {
      'strategy': 'text-cyan-600',
      'implementation': 'text-cyan-600',
      'optimization': 'text-indigo-600'
    };
    return metricClasses[type] || 'text-gray-600';
  }

  // Get feature dot class
  getFeatureDotClass(type: string): string {
    const dotClasses: { [key: string]: string } = {
      'methodology': 'bg-green-600',
      'innovation': 'bg-cyan-600',
      'partnership': 'bg-indigo-600'
    };
    return dotClasses[type] || 'bg-gray-600';
  }

  // Get quote background class
  getQuoteBgClass(type: string): string {
    const quoteClasses: { [key: string]: string } = {
      'methodology': 'bg-blue-50',
      'innovation': 'bg-cyan-50',
      'partnership': 'bg-indigo-50'
    };
    return quoteClasses[type] || 'bg-gray-50';
  }

  // Get metric value class
  getMetricValueClass(type: string): string {
    const valueClasses: { [key: string]: string } = {
      'roi': 'text-indigo-400',
      'cost': 'text-cyan-400',
      'timeline': 'text-indigo-400',
      'adoption': 'text-cyan-400'
    };
    return valueClasses[type] || 'text-gray-400';
  }

  // Get insight badge class
  getInsightBadgeClass(type: string): string {
    const badgeClasses: { [key: string]: string } = {
      'trending': 'text-cyan-600',
      'guide': 'text-indigo-600',
      'research': 'text-blue-600'
    };
    return badgeClasses[type] || 'text-gray-600';
  }

  // Select service
  selectService(service: Service): void {
    console.log('Selected service:', service.title);
    // In a real application, this could navigate to a detailed service page
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '../pipes/translate.pipe';

interface Milestone {
  year: string;
  description: string;
}

interface ExpertiseArea {
  title: string;
  description: string;
}

interface Award {
  id: string;
  title: string;
  organization: string;
  type: string;
  iconPath: string;
}

interface LeadershipMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  image: string;
}

interface TransformStep {
  letter: string;
  title: string;
  description: string;
}

interface SuccessFactor {
  id: string;
  title: string;
  description: string;
  type: string;
  iconPath: string;
}

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  position: string;
  image: string;
}

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterModule, TranslatePipe],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  // Company milestones
  milestones: Milestone[] = [
    {
      year: '2012',
      description: 'Company founded with 3 team members'
    },
    {
      year: '2015',
      description: 'Reached 50+ successful projects milestone'
    },
    {
      year: '2020',
      description: 'Expanded internationally with 25+ team members'
    },
    {
      year: '2025',
      description: '250+ projects delivered, industry recognition'
    }
  ];

  // Expertise areas
  expertiseAreas: ExpertiseArea[] = [
    {
      title: 'Strategic Planning',
      description: 'Market analysis, competitive positioning, growth strategies'
    },
    {
      title: 'Digital Transformation',
      description: 'Technology integration, process automation, digital workflows'
    },
    {
      title: 'Operational Excellence',
      description: 'Process optimization, quality management, efficiency improvement'
    },
    {
      title: 'Change Management',
      description: 'Organizational transformation, culture change, stakeholder engagement'
    }
  ];

  // Awards and recognition
  awards: Award[] = [
    {
      id: 'excellence-consulting',
      title: 'Excellence in Consulting',
      organization: 'Business Excellence Awards 2024',
      type: 'excellence',
      iconPath: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
    },
    {
      id: 'innovation-partner',
      title: 'Top Innovation Partner',
      organization: 'Tech Innovation Summit 2023',
      type: 'innovation',
      iconPath: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z'
    },
    {
      id: 'roi-results',
      title: 'Best ROI Results',
      organization: 'Consulting Excellence Awards 2023',
      type: 'roi',
      iconPath: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'
    },
    {
      id: 'client-satisfaction',
      title: 'Client Satisfaction Leader',
      organization: 'Industry Leadership Awards 2024',
      type: 'satisfaction',
      iconPath: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z'
    }
  ];

  // Media mentions
  mediaMentions: string[] = [
    'Forbes',
    'Harvard Business Review',
    'McKinsey Insights',
    'Industry Week',
    'Business Excellence Magazine'
  ];

  // Leadership team
  leadershipTeam: LeadershipMember[] = [
    {
      id: 'ceo',
      name: 'Sarah Mitchell',
      position: 'CEO & Founder',
      bio: '15+ years in strategic consulting with Fortune 500 companies. MBA from Wharton, former McKinsey consultant. Passionate about transforming traditional business approaches.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3'
    },
    {
      id: 'cto',
      name: 'Michael Chen',
      position: 'Chief Technology Officer',
      bio: '12+ years in digital transformation and enterprise architecture. Former Google engineer, Stanford CS graduate. Specializes in AI-driven business solutions.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3'
    },
    {
      id: 'coo',
      name: 'Emily Rodriguez',
      position: 'Chief Operating Officer',
      bio: '10+ years in operational excellence and process optimization. Six Sigma Black Belt, former Deloitte consultant. Expert in change management and organizational transformation.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop&ixlib=rb-4.0.3'
    }
  ];

  // TRANSFORM methodology steps
  transformSteps: TransformStep[] = [
    {
      letter: 'T',
      title: 'Target Analysis',
      description: 'Comprehensive assessment of current state and desired outcomes'
    },
    {
      letter: 'R',
      title: 'Research & Discovery',
      description: 'Deep dive into market conditions, competitive landscape, and opportunities'
    },
    {
      letter: 'A',
      title: 'Architecture Design',
      description: 'Strategic framework development and solution architecture'
    },
    {
      letter: 'N',
      title: 'Navigate Implementation',
      description: 'Phased execution with continuous monitoring and adjustment'
    }
  ];

  // Success factors
  successFactors: SuccessFactor[] = [
    {
      id: 'data-driven',
      title: 'Data-Driven Decisions',
      description: 'Every recommendation backed by comprehensive data analysis and market research',
      type: 'data',
      iconPath: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
    },
    {
      id: 'stakeholder-engagement',
      title: 'Stakeholder Engagement',
      description: 'Collaborative approach ensuring buy-in and smooth implementation across all levels',
      type: 'engagement',
      iconPath: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
    },
    {
      id: 'agile-implementation',
      title: 'Agile Implementation',
      description: 'Flexible execution with rapid iterations and continuous improvement cycles',
      type: 'agile',
      iconPath: 'M13 10V3L4 14h7v7l9-11h-7z'
    }
  ];

  // Client testimonials
  testimonials: Testimonial[] = [
    {
      id: 'james-wilson',
      quote: 'Namthaja didn\'t just deliver a solution—they transformed our entire approach to environmental strategy. The 97% model accuracy speaks for itself, but the environmental compliance transformation has been equally valuable.',
      name: 'James Wilson',
      position: 'CEO, TechManufacturing Inc.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3'
    },
    {
      id: 'maria-garcia',
      quote: 'Their expertise in digital transformation is unmatched. They guided us through a complex modernization project that reduced our operational costs by 65% while improving customer satisfaction.',
      name: 'Maria Garcia',
      position: 'CTO, FinanceForward Solutions',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.0.3'
    }
  ];

  constructor() {}

  // Get milestone color class based on year
  getMilestoneColorClass(year: string): string {
    const colorClasses: { [key: string]: string } = {
      '2012': 'bg-blue-600',
      '2015': 'bg-cyan-600',
      '2020': 'bg-indigo-600',
      '2025': 'bg-green-600'
    };
    return colorClasses[year] || 'bg-gray-600';
  }

  // Get award background class based on type
  getAwardBgClass(type: string): string {
    const bgClasses: { [key: string]: string } = {
      'excellence': 'bg-cyan-600',
      'innovation': 'bg-indigo-600',
      'roi': 'bg-green-600',
      'satisfaction': 'bg-cyan-600'
    };
    return bgClasses[type] || 'bg-gray-600';
  }

  // Get TRANSFORM step background class based on letter
  getStepBgClass(letter: string): string {
    const bgClasses: { [key: string]: string } = {
      'T': 'bg-blue-600',
      'R': 'bg-cyan-600',
      'A': 'bg-indigo-600',
      'N': 'bg-green-600'
    };
    return bgClasses[letter] || 'bg-gray-600';
  }

  // Get success factor background class based on type
  getFactorBgClass(type: string): string {
    const bgClasses: { [key: string]: string } = {
      'data': 'bg-blue-100',
      'engagement': 'bg-cyan-100',
      'agile': 'bg-indigo-100'
    };
    return bgClasses[type] || 'bg-gray-100';
  }

  // Get success factor icon class based on type
  getFactorIconClass(type: string): string {
    const iconClasses: { [key: string]: string } = {
      'data': 'text-blue-600',
      'engagement': 'text-cyan-600',
      'agile': 'text-indigo-600'
    };
    return iconClasses[type] || 'text-gray-600';
  }
}

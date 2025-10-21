import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '../pipes/translate.pipe';
import { LanguageService } from '../services/language.service';

interface TeamMember {
  id: number;
  name: string;
  title: string;
  role: string;
  image: string;
  description: string;
  approach: {
    title: string;
    description: string;
  };
  skills: string[];
}

@Component({
  selector: 'app-culture',
  imports: [CommonModule, RouterModule, TranslatePipe],
  templateUrl: './culture.html',
  styleUrl: './culture.scss'
})
export class Culture implements OnInit {
  // Language support
  isRTL: boolean = false;
  translationsLoaded: boolean = false;

  // Team members data
  teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "CEO & Founder",
      role: "leadership",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3",
      description: "Former McKinsey partner with 15 years transforming Fortune 500 companies. Passionate about sustainable growth strategies.",
      approach: {
        title: "Problem-Solving Approach",
        description: "I believe every challenge contains the seeds of breakthrough innovation. My role is helping clients see those possibilities."
      },
      skills: ["Strategy", "Leadership"]
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      title: "Chief Technology Officer",
      role: "technology",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",
      description: "AI and automation expert who led digital transformations at Google and Tesla. Turns complex tech into business value.",
      approach: {
        title: "Innovation Philosophy",
        description: "Technology should feel like magic to users but be built on solid engineering principles. That's where transformation happens."
      },
      skills: ["AI/ML", "Digital Transform"]
    },
    {
      id: 3,
      name: "Dr. Amelia Foster",
      title: "Head of Strategy",
      role: "strategy",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop&ixlib=rb-4.0.3",
      description: "PhD in Organizational Psychology, former Bain consultant. Specializes in change management and cultural transformation.",
      approach: {
        title: "Change Approach",
        description: "Sustainable transformation happens when people feel empowered, not imposed upon. Culture eats strategy for breakfast."
      },
      skills: ["Psychology", "Change Mgmt"]
    },
    {
      id: 4,
      name: "James Park",
      title: "Operations Director",
      role: "operations",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3",
      description: "Lean Six Sigma Black Belt with 12 years optimizing manufacturing and service operations across industries.",
      approach: {
        title: "Optimization Mindset",
        description: "Every process has hidden potential. My job is finding those efficiency gains that compound into transformational results."
      },
      skills: ["Lean", "Process Opt"]
    },
    {
      id: 5,
      name: "Lisa Thompson",
      title: "Client Success Manager",
      role: "client-success",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3",
      description: "Former client who joined our team after experiencing our transformation impact firsthand. Ensures every partnership succeeds.",
      approach: {
        title: "Client Advocacy",
        description: "Having been on the client side, I understand the challenges. My mission is making every partnership feel effortless and rewarding."
      },
      skills: ["Relationship", "Success"]
    },
    {
      id: 6,
      name: "David Kim",
      title: "Data Analytics Lead",
      role: "analytics",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3",
      description: "Former Netflix data scientist who turns business questions into actionable insights through advanced analytics and visualization.",
      approach: {
        title: "Data Philosophy",
        description: "Data tells stories, but the right questions unlock transformation. I help clients ask better questions and act on the answers."
      },
      skills: ["Analytics", "Insights"]
    }
  ];

  constructor(private languageService: LanguageService) {}

  ngOnInit(): void {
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

  // Get member background class based on role
  getMemberBgClass(role: string): string {
    const bgClasses: { [key: string]: string } = {
      'leadership': 'bg-blue-50',
      'technology': 'bg-cyan-50',
      'strategy': 'bg-indigo-50',
      'operations': 'bg-blue-50',
      'client-success': 'bg-cyan-50',
      'analytics': 'bg-indigo-50'
    };
    return bgClasses[role] || 'bg-gray-50';
  }

  // Get skill badge class based on skill type
  getSkillBadgeClass(skill: string): string {
    const skillClasses: { [key: string]: string } = {
      'Strategy': 'bg-blue-600',
      'Leadership': 'bg-cyan-600',
      'AI/ML': 'bg-blue-600',
      'Digital Transform': 'bg-cyan-600',
      'Psychology': 'bg-blue-600',
      'Change Mgmt': 'bg-indigo-600',
      'Lean': 'bg-blue-600',
      'Process Opt': 'bg-cyan-600',
      'Relationship': 'bg-blue-600',
      'Success': 'bg-indigo-600',
      'Analytics': 'bg-blue-600',
      'Insights': 'bg-cyan-600'
    };
    return skillClasses[skill] || 'bg-gray-600';
  }

  // Toggle member details (placeholder for future implementation)
  toggleMemberDetails(member: TeamMember): void {
    console.log('Toggling details for:', member.name);
    // In a real application, this could expand/collapse additional member details
  }
}

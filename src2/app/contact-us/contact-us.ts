import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../pipes/translate.pipe';

interface EngagementLevel {
  id: string;
  title: string;
  description: string;
  type: string;
  iconPath: string;
  features: string[];
  buttonText: string;
}

interface TeamMember {
  id: string;
  name: string;
  firstName: string;
  position: string;
  bio: string;
  image: string;
  type: string;
  credentials: string[];
}

interface DirectContact {
  id: string;
  title: string;
  value: string;
  note: string;
  type: string;
  iconPath: string;
}

interface NextStep {
  step: number;
  title: string;
  description: string;
}

interface Testimonial {
  id: string;
  name: string;
  position: string;
  quote: string;
  image: string;
}

interface BookingForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  challenge: string;
  description: string;
}

interface ContactForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  companySize: string;
  serviceInterest: string;
  timeline: string;
  budget: string;
  description: string;
  privacyAgreed: boolean;
}

@Component({
  selector: 'app-contact-us',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.scss'
})
export class ContactUs {
  // Current month for calendar
  currentMonth: string = 'January 2025';
  
  // Week days
  weekDays: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Calendar days
  calendarDays: any[] = [
    { value: 29, disabled: true },
    { value: 30, disabled: true },
    { value: 31, disabled: true },
    { value: 1, available: true },
    { value: 2, available: true },
    { value: 3, available: true },
    { value: 4, available: true },
    { value: 5, available: true },
    { value: 6, available: true },
    { value: 7, available: true },
    { value: 8, available: true },
    { value: 9, available: true },
    { value: 10, available: true },
    { value: 11, available: true },
    { value: 12, available: true },
    { value: 13, available: true },
    { value: 14, available: true },
    { value: 15, available: true, selected: true },
    { value: 16, available: true },
    { value: 17, available: true },
    { value: 18, available: true }
  ];
  
  // Selected date and time
  selectedDate: string = 'Jan 15';
  selectedTimeSlot: string = '2:00 PM';
  
  // Time slots
  timeSlots: any[] = [
    { time: '9:00 AM', available: true },
    { time: '10:30 AM', available: true },
    { time: '2:00 PM', available: true, selected: true },
    { time: '3:30 PM', available: true }
  ];
  
  // Engagement levels
  engagementLevels: EngagementLevel[] = [
    {
      id: 'immediate',
      title: 'Immediate Consultation',
      description: 'Need quick answers or facing an urgent challenge? Book a 30-minute strategy session with our experts.',
      type: 'immediate',
      iconPath: 'M13 10V3L4 14h7v7l9-11h-7z',
      features: [
        'Same-day availability',
        'Expert problem-solving',
        'Actionable recommendations'
      ],
      buttonText: 'Book Now - Free 30 Min Session'
    },
    {
      id: 'project',
      title: 'Detailed Project Inquiry',
      description: 'Planning a comprehensive transformation? Share your project details for a customized proposal.',
      type: 'project',
      iconPath: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
      features: [
        'Detailed project assessment',
        'Custom proposal development',
        'ROI projections included'
      ],
      buttonText: 'Request Detailed Proposal'
    },
    {
      id: 'resources',
      title: 'Resource Access',
      description: 'Explore our knowledge base and download valuable resources to kickstart your transformation.',
      type: 'resources',
      iconPath: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
      features: [
        'Industry insights & reports',
        'Implementation frameworks',
        'Follow-up consultation included'
      ],
      buttonText: 'Access Resources'
    },
    {
      id: 'partnership',
      title: 'Partnership Discussion',
      description: 'Interested in strategic partnerships, referral opportunities, or collaborative ventures?',
      type: 'partnership',
      iconPath: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
      features: [
        'Strategic alliance opportunities',
        'Referral program details',
        'Collaboration frameworks'
      ],
      buttonText: 'Discuss Partnership'
    }
  ];
  
  // Team members
  teamMembers: TeamMember[] = [
    {
      id: 'michael',
      name: 'Michael Chen',
      firstName: 'Michael',
      position: 'Strategic Planning Expert',
      bio: '15+ years helping Fortune 500 companies develop and execute transformational strategies.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
      type: 'strategy',
      credentials: [
        'MBA from Wharton',
        'Former McKinsey Consultant',
        '$2B+ in value created'
      ]
    },
    {
      id: 'sarah',
      name: 'Sarah Rodriguez',
      firstName: 'Sarah',
      position: 'Digital Transformation Specialist',
      bio: 'Technology leader with expertise in AI implementation and digital process optimization.',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      type: 'digital',
      credentials: [
        'MS Computer Science MIT',
        'Former Google Tech Lead',
        '50+ digital transformations'
      ]
    },
    {
      id: 'david',
      name: 'David Thompson',
      firstName: 'David',
      position: 'Operations Excellence Director',
      bio: 'Lean Six Sigma expert specializing in operational efficiency and performance optimization.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
      type: 'operations',
      credentials: [
        'Lean Six Sigma Master',
        'Former Toyota Executive',
        '40% avg. efficiency gains'
      ]
    }
  ];
  
  // Direct contacts
  directContacts: DirectContact[] = [
    {
      id: 'phone',
      title: 'Phone',
      value: '+1 (555) 012-3456',
      note: 'Mon-Fri 9AM-6PM EST',
      type: 'phone',
      iconPath: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
    },
    {
      id: 'email',
      title: 'Email',
      value: 'hello@namthaja.com',
      note: 'Response within 4 hours',
      type: 'email',
      iconPath: 'M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
    },
    {
      id: 'office',
      title: 'Office',
      value: '123 Business District\nNew York, NY 10001',
      note: 'By appointment only',
      type: 'office',
      iconPath: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z'
    }
  ];
  
  // Next steps
  nextSteps: NextStep[] = [
    {
      step: 1,
      title: 'Immediate Confirmation',
      description: 'You\'ll receive an instant confirmation email with next steps'
    },
    {
      step: 2,
      title: 'Expert Review',
      description: 'Our team reviews your inquiry and assigns the best-fit consultant'
    },
    {
      step: 3,
      title: 'Personalized Response',
      description: 'Within 24 hours, you\'ll receive a detailed response with recommendations'
    },
    {
      step: 4,
      title: 'Strategy Session',
      description: 'Schedule a deeper consultation to explore solutions'
    }
  ];
  
  // Trust signals
  trustSignals: string[] = [
    'SSL encrypted data transmission',
    'GDPR compliant privacy practices',
    'No spam or unsolicited communications'
  ];
  
  // Testimonials
  testimonials: Testimonial[] = [
    {
      id: 'jennifer',
      name: 'Jennifer Walsh',
      position: 'CEO, TechFlow Solutions',
      quote: 'The initial consultation was incredibly valuable. They quickly understood our challenges and provided actionable insights that we implemented immediately.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3'
    },
    {
      id: 'marcus',
      name: 'Marcus Johnson',
      position: 'COO, Global Manufacturing',
      quote: 'Best consultation I\'ve ever had. They came prepared, asked the right questions, and delivered a clear roadmap. The follow-up was exceptional.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      id: 'lisa',
      name: 'Lisa Chen',
      position: 'Director, Innovation Labs',
      quote: 'The consultation process was seamless. From booking to follow-up, everything was professional and value-driven. Highly recommend starting here.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3'
    }
  ];
  
  // Form data
  bookingForm: BookingForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    challenge: '',
    description: ''
  };
  
  contactForm: ContactForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    companySize: '',
    serviceInterest: '',
    timeline: '',
    budget: '',
    description: '',
    privacyAgreed: false
  };
  
  // Form options
  challenges = [
    { value: 'strategy', label: 'Strategic Planning & Direction' },
    { value: 'digital', label: 'Digital Transformation' },
    { value: 'operations', label: 'Operations Optimization' },
    { value: 'growth', label: 'Growth & Scaling' },
    { value: 'performance', label: 'Performance Improvement' },
    { value: 'other', label: 'Other/Multiple Areas' }
  ];
  
  companySizes = [
    { value: 'startup', label: 'Startup (1-10 employees)' },
    { value: 'small', label: 'Small (11-50 employees)' },
    { value: 'medium', label: 'Medium (51-200 employees)' },
    { value: 'large', label: 'Large (201-1000 employees)' },
    { value: 'enterprise', label: 'Enterprise (1000+ employees)' }
  ];
  
  serviceInterests = [
    { value: 'strategy', label: 'Strategic Planning' },
    { value: 'digital', label: 'Digital Transformation' },
    { value: 'operations', label: 'Operations Optimization' },
    { value: 'implementation', label: 'Implementation Support' },
    { value: 'consulting', label: 'General Consulting' },
    { value: 'partnership', label: 'Partnership Opportunity' }
  ];
  
  projectTimelines = [
    { value: 'immediate', label: 'Immediate (within 1 month)' },
    { value: 'short', label: 'Short-term (1-3 months)' },
    { value: 'medium', label: 'Medium-term (3-6 months)' },
    { value: 'long', label: 'Long-term (6+ months)' },
    { value: 'planning', label: 'Planning phase' }
  ];
  
  budgetRanges = [
    { value: 'under-25k', label: 'Under $25,000' },
    { value: '25k-50k', label: '$25,000 - $50,000' },
    { value: '50k-100k', label: '$50,000 - $100,000' },
    { value: '100k-250k', label: '$100,000 - $250,000' },
    { value: '250k-500k', label: '$250,000 - $500,000' },
    { value: 'over-500k', label: 'Over $500,000' }
  ];

  constructor() {}

  // Scroll functions
  scrollToBooking(): void {
    const element = document.getElementById('booking-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToContact(): void {
    const element = document.getElementById('contact-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Calendar functions
  previousMonth(): void {
    console.log('Previous month');
  }

  nextMonth(): void {
    console.log('Next month');
  }

  selectDate(day: any): void {
    if (day.available) {
      this.calendarDays.forEach(d => d.selected = false);
      day.selected = true;
      this.selectedDate = `Jan ${day.value}`;
    }
  }

  selectTimeSlot(slot: any): void {
    if (slot.available) {
      this.timeSlots.forEach(s => s.selected = false);
      slot.selected = true;
      this.selectedTimeSlot = slot.time;
    }
  }

  // Engagement level functions
  selectEngagement(engagement: EngagementLevel): void {
    console.log('Selected engagement:', engagement.title);
    if (engagement.type === 'immediate' || engagement.type === 'partnership') {
      this.scrollToBooking();
    } else if (engagement.type === 'project') {
      this.scrollToContact();
    } else if (engagement.type === 'resources') {
      // Navigate to resources page
      console.log('Navigate to resources');
    }
  }

  // Team member functions
  selectConsultant(member: TeamMember): void {
    console.log('Selected consultant:', member.name);
    this.scrollToBooking();
  }

  // Form validation
  isBookingValid(): boolean {
    return !!(this.bookingForm.firstName && 
              this.bookingForm.lastName && 
              this.bookingForm.email && 
              this.bookingForm.challenge &&
              this.selectedDate && 
              this.selectedTimeSlot);
  }

  isContactFormValid(): boolean {
    return !!(this.contactForm.firstName && 
              this.contactForm.lastName && 
              this.contactForm.email && 
              this.contactForm.serviceInterest && 
              this.contactForm.description && 
              this.contactForm.privacyAgreed);
  }

  // Form submission
  submitBooking(event: Event): void {
    event.preventDefault();
    if (this.isBookingValid()) {
      console.log('Booking submitted:', this.bookingForm);
      alert('Consultation booked successfully! You will receive a confirmation email shortly.');
    }
  }

  submitContact(event: Event): void {
    event.preventDefault();
    if (this.isContactFormValid()) {
      console.log('Contact form submitted:', this.contactForm);
      alert('Message sent successfully! We will respond within 24 hours.');
    }
  }

  // Session summary
  getSessionSummary(): string {
    return `${this.selectedDate}, 2025 at ${this.selectedTimeSlot} EST`;
  }

  // Dynamic class functions
  getEngagementIconBgClass(type: string): string {
    const bgClasses: { [key: string]: string } = {
      'immediate': 'bg-blue-100 group-hover:bg-blue-600',
      'project': 'bg-cyan-100 group-hover:bg-cyan-600',
      'resources': 'bg-indigo-100 group-hover:bg-indigo-600',
      'partnership': 'bg-blue-100 group-hover:bg-blue-600'
    };
    return bgClasses[type] || 'bg-gray-100 group-hover:bg-gray-600';
  }

  getEngagementIconClass(type: string): string {
    const iconClasses: { [key: string]: string } = {
      'immediate': 'text-blue-600',
      'project': 'text-cyan-600',
      'resources': 'text-indigo-600',
      'partnership': 'text-blue-600'
    };
    return iconClasses[type] || 'text-gray-600';
  }

  getEngagementButtonClass(type: string): string {
    const buttonClasses: { [key: string]: string } = {
      'immediate': 'btn-primary',
      'project': 'btn-secondary',
      'resources': 'btn-secondary',
      'partnership': 'btn-primary'
    };
    return buttonClasses[type] || 'btn-primary';
  }

  getCalendarDayClass(day: any): string {
    if (day.disabled) {
      return 'text-gray-400 cursor-not-allowed';
    } else if (day.selected) {
      return 'bg-blue-600 text-white rounded-lg cursor-pointer';
    } else if (day.available) {
      return 'hover:bg-blue-50 rounded-lg cursor-pointer';
    }
    return 'text-gray-400 cursor-not-allowed';
  }

  getTimeSlotClass(slot: any): string {
    if (slot.selected) {
      return 'bg-cyan-600 text-white';
    } else if (slot.available) {
      return 'border-gray-200 hover:border-blue-600 hover:bg-blue-50';
    }
    return 'border-gray-200 cursor-not-allowed';
  }

  getMemberBorderClass(type: string): string {
    const borderClasses: { [key: string]: string } = {
      'strategy': 'border-blue-100 group-hover:border-blue-600',
      'digital': 'border-cyan-100 group-hover:border-cyan-600',
      'operations': 'border-indigo-100 group-hover:border-indigo-600'
    };
    return borderClasses[type] || 'border-gray-100 group-hover:border-gray-600';
  }

  getConsultantButtonClass(type: string): string {
    const buttonClasses: { [key: string]: string } = {
      'strategy': 'btn-primary',
      'digital': 'btn-secondary',
      'operations': 'btn-secondary'
    };
    return buttonClasses[type] || 'btn-primary';
  }

  getContactIconBgClass(type: string): string {
    const bgClasses: { [key: string]: string } = {
      'phone': 'bg-blue-100',
      'email': 'bg-cyan-100',
      'office': 'bg-indigo-100'
    };
    return bgClasses[type] || 'bg-gray-100';
  }

  getContactIconClass(type: string): string {
    const iconClasses: { [key: string]: string } = {
      'phone': 'text-blue-600',
      'email': 'text-cyan-600',
      'office': 'text-indigo-600'
    };
    return iconClasses[type] || 'text-gray-600';
  }

  getStepBgClass(step: number): string {
    const stepClasses: { [key: number]: string } = {
      1: 'bg-blue-600',
      2: 'bg-cyan-600',
      3: 'bg-indigo-600',
      4: 'bg-green-600'
    };
    return stepClasses[step] || 'bg-gray-600';
  }
}
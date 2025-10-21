import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../services/language.service';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-our-services',
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './our-services.html',
  styleUrl: './our-services.scss'
})
export class OurServices implements OnInit, AfterViewInit {
  // Language support
  isRTL: boolean = false;
  translationsLoaded: boolean = false;

  constructor(private languageService: LanguageService) {}

  ngOnInit() {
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

  ngAfterViewInit() {
    this.initializeInteractiveFeatures();
  }

  private initializeInteractiveFeatures() {
    // Capability Matching Tool
    const findSolutionsBtn = document.getElementById('find-solutions-btn');
    if (findSolutionsBtn) {
      findSolutionsBtn.addEventListener('click', () => {
        this.handleFindSolutions();
      });
    }

    // ROI Calculator
    const calculateRoiBtn = document.getElementById('calculate-roi');
    if (calculateRoiBtn) {
      calculateRoiBtn.addEventListener('click', () => {
        this.calculateROI();
      });
    }

    // Auto-calculate ROI on page load
    setTimeout(() => {
      this.calculateROI();
    }, 100);

    // Add scroll-triggered animations
    this.initializeScrollAnimations();
  }

  private handleFindSolutions() {
    const industry = (document.getElementById('industry-select') as HTMLSelectElement)?.value;
    const challenge = (document.getElementById('challenge-select') as HTMLSelectElement)?.value;
    const outcome = (document.getElementById('outcome-select') as HTMLSelectElement)?.value;

    if (!industry || !challenge || !outcome) {
      alert('يرجى ملء جميع الحقول للحصول على توصيات مخصصة.');
      return;
    }

    const recommendations = this.generateRecommendations(industry, challenge, outcome);
    this.displayRecommendations(recommendations);
  }

  private generateRecommendations(industry: string, challenge: string, outcome: string) {
    const serviceMap: { [key: string]: { [key: string]: string[] } | string[] } = {
      'agriculture': {
        'efficiency': ['Environmental Implementation Solutions', 'Environmental Optimization & Growth'],
        'sustainability': ['Environmental Strategy Consulting', 'Environmental Optimization & Growth'],
        'conservation': ['Environmental Strategy Consulting', 'Environmental Implementation Solutions']
      },
      'renewable': {
        'carbon': ['Environmental Strategy Consulting', 'Environmental Implementation Solutions'],
        'efficiency': ['Environmental Implementation Solutions', 'Environmental Optimization & Growth'],
        'innovation': ['Environmental Strategy Consulting', 'Environmental Optimization & Growth']
      },
      'waste': {
        'pollution': ['Environmental Implementation Solutions', 'Environmental Optimization & Growth'],
        'efficiency': ['Environmental Strategy Consulting', 'Environmental Implementation Solutions'],
        'sustainability': ['Environmental Strategy Consulting', 'Environmental Optimization & Growth']
      },
      'default': ['Environmental Strategy Consulting', 'Environmental Implementation Solutions', 'Environmental Optimization & Growth']
    };

    const industryServices = serviceMap[industry] || serviceMap['default'];
    const challengeServices = Array.isArray(industryServices) 
      ? industryServices 
      : (industryServices as { [key: string]: string[] })[challenge] || serviceMap['default'] as string[];

    return challengeServices.map(service => ({
      name: service,
      description: this.getServiceDescription(service),
      timeline: this.getServiceTimeline(service),
      roi: this.getServiceROI(service)
    }));
  }

  private getServiceDescription(service: string): string {
    const descriptions: { [key: string]: string } = {
      'Environmental Strategy Consulting': 'Comprehensive environmental strategic planning and sustainability consulting to align your vision with green market opportunities',
      'Environmental Implementation Solutions': 'End-to-end environmental implementation services that turn green strategic plans into operational reality with measurable sustainability results',
      'Environmental Optimization & Growth': 'Continuous environmental improvement and sustainable growth acceleration services that maximize green performance and unlock new eco-opportunities'
    };
    return descriptions[service] || 'Customized environmental solution';
  }

  private getServiceTimeline(service: string): string {
    const timelines: { [key: string]: string } = {
      'Environmental Strategy Consulting': '3-6 Months',
      'Environmental Implementation Solutions': '2-8 Months',
      'Environmental Optimization & Growth': 'Ongoing'
    };
    return timelines[service] || '3-6 Months';
  }

  private getServiceROI(service: string): string {
    const rois: { [key: string]: string } = {
      'Environmental Strategy Consulting': '40-60%',
      'Environmental Implementation Solutions': '30-50%',
      'Environmental Optimization & Growth': '50-80%'
    };
    return rois[service] || '40-60%';
  }

  private displayRecommendations(recommendations: any[]) {
    const recommendationList = document.getElementById('recommendation-list');
    const recommendationsSection = document.getElementById('recommendations');

    if (!recommendationList || !recommendationsSection) return;

    recommendationList.innerHTML = '';
    
    recommendations.forEach(rec => {
      const recElement = document.createElement('div');
      recElement.className = 'bg-primary-50 rounded-lg p-4 border border-primary-200';
      recElement.innerHTML = `
        <div class="flex justify-between items-start mb-2">
          <h4 class="font-semibold text-primary">${rec.name}</h4>
          <span class="text-xs bg-success text-white px-2 py-1 rounded">${rec.roi} Environmental Impact</span>
        </div>
        <p class="text-sm text-text-secondary mb-2">${rec.description}</p>
        <div class="text-xs text-text-secondary">Timeline: ${rec.timeline}</div>
      `;
      recommendationList.appendChild(recElement);
    });

    recommendationsSection.classList.remove('hidden');
  }

  private calculateROI() {
    const revenueElement = document.getElementById('current-revenue') as HTMLInputElement;
    const costsElement = document.getElementById('current-costs') as HTMLInputElement;
    const investmentElement = document.getElementById('investment') as HTMLInputElement;
    const improvementRateElement = document.getElementById('improvement-rate') as HTMLSelectElement;

    if (!revenueElement || !costsElement || !investmentElement || !improvementRateElement) return;

    const revenue = parseFloat(revenueElement.value) || 0;
    const costs = parseFloat(costsElement.value) || 0;
    const investment = parseFloat(investmentElement.value) || 0;
    const improvementRate = parseFloat(improvementRateElement.value) || 25;

    const revenueIncrease = revenue * (improvementRate / 100);
    const costSavings = costs * (improvementRate / 200); // Half the improvement rate for cost savings
    const totalBenefit = revenueIncrease + costSavings;
    const roi = ((totalBenefit - investment) / investment) * 100;
    const paybackPeriod = investment / (totalBenefit / 12);

    const roiPercentageElement = document.getElementById('roi-percentage');
    const revenueIncreaseElement = document.getElementById('revenue-increase');
    const costSavingsElement = document.getElementById('cost-savings');
    const paybackPeriodElement = document.getElementById('payback-period');

    if (roiPercentageElement) roiPercentageElement.textContent = Math.round(roi) + '%';
    if (revenueIncreaseElement) revenueIncreaseElement.textContent = Math.round(revenueIncrease / 1000) + 'K kWh';
    if (costSavingsElement) costSavingsElement.textContent = '$' + Math.round(costSavings / 1000) + 'K';
    if (paybackPeriodElement) paybackPeriodElement.textContent = paybackPeriod.toFixed(1) + ' Months';
  }

  private initializeScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.card, section').forEach(el => {
      observer.observe(el);
    });
  }
}

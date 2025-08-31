import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface PricingPlan {
  id: number;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing.html',
  styleUrl: './pricing.css',
})
export class Pricing {
  pricingPlans: PricingPlan[] = [
    {
      id: 1,
      name: 'Basic Review',
      price: 49,
      period: 'one-time',
      description: 'Essential resume review with key improvements',
      features: [
        'Grammar and spelling check',
        'Format and structure review',
        'Basic content suggestions',
        '24-hour turnaround',
        'Email support',
        '1 revision included',
      ],
      cta: 'Get Started',
    },
    {
      id: 2,
      name: 'Professional Review',
      price: 99,
      period: 'one-time',
      description: 'Comprehensive review with industry insights',
      features: [
        'Everything in Basic Review',
        'Industry-specific optimization',
        'ATS compatibility check',
        'Keyword optimization',
        '48-hour turnaround',
        'Priority email support',
        '2 revisions included',
        'Cover letter template',
      ],
      popular: true,
      cta: 'Most Popular',
    },
    {
      id: 3,
      name: 'Premium Review',
      price: 199,
      period: 'one-time',
      description: 'Complete transformation with career coaching',
      features: [
        'Everything in Professional Review',
        'Complete rewrite if needed',
        'Cover letter review',
        'LinkedIn profile optimization',
        '30-minute career consultation',
        '72-hour turnaround',
        'Phone support',
        'Unlimited revisions',
        'Interview preparation guide',
        'Salary negotiation tips',
      ],
      cta: 'Get Premium',
    },
  ];

  constructor(private router: Router) {}

  selectPlan(plan: PricingPlan): void {
    // Navigate to booking page with plan pre-selected
    this.router.navigate(['/booking'], {
      queryParams: { service: plan.id },
    });
  }

  scrollToServices(): void {
    const servicesElement = document.getElementById('services');
    if (servicesElement) {
      servicesElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

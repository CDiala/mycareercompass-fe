import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
  price: string;
  popular?: boolean;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  services: Service[] = [
    {
      id: 1,
      title: 'Basic Review',
      description: 'Essential resume review with key improvements',
      icon: 'basic',
      features: [
        'Grammar and spelling check',
        'Format and structure review',
        'Basic content suggestions',
        '24-hour turnaround',
      ],
      price: '$49',
    },
    {
      id: 2,
      title: 'Professional Review',
      description: 'Comprehensive review with industry insights',
      icon: 'professional',
      features: [
        'Everything in Basic Review',
        'Industry-specific optimization',
        'ATS compatibility check',
        'Keyword optimization',
        '48-hour turnaround',
      ],
      price: '$99',
      popular: true,
    },
    {
      id: 3,
      title: 'Premium Review',
      description: 'Complete transformation with career coaching',
      icon: 'premium',
      features: [
        'Everything in Professional Review',
        'Complete rewrite if needed',
        'Cover letter review',
        'LinkedIn profile optimization',
        '30-minute career consultation',
        '72-hour turnaround',
      ],
      price: '$199',
    },
  ];

  constructor(
    private router: Router,
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer
  ) {
    ['basic', 'professional', 'premium'].forEach((icon) => {
      this.iconRegistry.addSvgIcon(
        icon,
        this.sanitizer.bypassSecurityTrustResourceUrl(`svgs/${icon}.svg`)
      );
    });
  }

  learnMore(service: Service): void {
    // Navigate to booking page with service pre-selected
    this.router.navigate(['/booking'], {
      queryParams: { service: service.id },
    });
  }
}

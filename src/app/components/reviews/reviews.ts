import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';

interface Review {
  id: number;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  service: string;
  verified: boolean;
}

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css',
})
export class Reviews implements OnInit {
  reviews: Review[] = [];
  reviewForm: FormGroup;
  selectedRating = 0;
  isSubmitting = false;

  constructor(private fb: FormBuilder) {
    this.reviewForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      service: ['', [Validators.required]],
      rating: [0, [Validators.required, Validators.min(1)]],
      comment: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews(): void {
    // Mock data - in real app, this would come from a service
    this.reviews = [
      {
        id: 1,
        customerName: 'Patience Agba',
        rating: 5,
        comment:
          'MyCareerCompass surpasses its competitors in service & quality, from my mock interviews to helping me edit my resume, the constructive feedback and words of wisdom I received. MyCareerCompass helped me secure my dream job with a leading organization here in Fort St. John, Canada and I am on my way to securing my Permanent Residence (PR). Their level of professionalism was outstanding and I highly recommend MyCareerCompass to anyone looking for a job.',
        date: '2025-01-15',
        service: 'Professional Review',
        verified: true,
      },
      // {
      //   id: 2,
      //   customerName: 'Patience Agba',
      //   rating: 5,
      //   comment:
      //     'Beyond resumes and job strategy, what stood out was how much they cared. My coaches believed in me until I believed in myself. I will always be grateful.',
      //   date: '2024-01-10',
      //   service: 'Premium Review',
      //   verified: true,
      // },
      {
        id: 3,
        customerName: 'Raphael',
        rating: 5,
        comment:
          'Immense Thanks for the very friendly call. I was thinking it would be a stressful process. Thanks for transforming my resume. I like the simplistic and professional way it looks and sounds. I would definitely recommend.',
        date: '2024-01-08',
        service: 'Basic Review',
        verified: true,
      },
      {
        id: 4,
        customerName: 'Anonymous',
        rating: 5,
        comment:
          'We had a session the other day. The coach behind MyCareerCompass is a kind-hearted and high quality man. I highly recommend him to anyone looking for a job.',
        date: '2024-01-05',
        service: 'Premium Review',
        verified: true,
      },
      // {
      //   id: 5,
      //   customerName: 'Lisa Wang',
      //   rating: 5,
      //   comment:
      //     'Professional, timely, and effective. My resume went from generic to compelling. I received multiple callbacks within days of updating my applications.',
      //   date: '2024-01-03',
      //   service: 'Professional Review',
      //   verified: true,
      // },
      // {
      //   id: 6,
      //   customerName: 'James Wilson',
      //   rating: 5,
      //   comment:
      //     'Great experience from start to finish. The booking process was smooth, the review was comprehensive, and the results were immediate. My new resume helped me secure a 20% salary increase!',
      //   date: '2024-01-01',
      //   service: 'Professional Review',
      //   verified: true,
      // },
    ];
  }

  setRating(rating: number): void {
    this.selectedRating = rating;
    this.reviewForm.patchValue({ rating });
  }

  onSubmitReview(): void {
    if (this.reviewForm.valid && this.selectedRating > 0) {
      this.isSubmitting = true;

      // Simulate API call
      setTimeout(() => {
        console.log('Review submitted:', this.reviewForm.value);
        this.isSubmitting = false;

        // Reset form
        this.reviewForm.reset();
        this.selectedRating = 0;

        // Show success message (you could add a toast notification here)
        alert('Thank you for your review! It will be published after moderation.');
      }, 2000);
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.reviewForm.controls).forEach((key) => {
      const control = this.reviewForm.get(key);
      control?.markAsTouched();
    });
  }
}

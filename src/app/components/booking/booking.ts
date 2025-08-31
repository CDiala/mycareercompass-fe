import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

interface BookingForm {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
}

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking implements OnInit {
  bookingForm: FormGroup;
  isSubmitting = false;

  constructor(private fb: FormBuilder, private route: ActivatedRoute) {
    this.bookingForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      serviceType: ['', [Validators.required]],
      preferredDate: ['', [Validators.required]],
      preferredTime: ['', [Validators.required]],
      additionalNotes: [''],
    });
  }

  ngOnInit(): void {
    // Check for pre-selected service from query params
    this.route.queryParams.subscribe((params) => {
      if (params['service']) {
        const serviceMap: { [key: string]: string } = {
          '1': 'basic',
          '2': 'professional',
          '3': 'premium',
        };
        const serviceType = serviceMap[params['service']];
        if (serviceType) {
          this.bookingForm.patchValue({ serviceType });
        }
      }
    });
  }

  onSubmit(): void {
    if (this.bookingForm.valid) {
      this.isSubmitting = true;

      // Simulate API call
      setTimeout(() => {
        console.log('Booking submitted:', this.bookingForm.value);
        this.isSubmitting = false;
        // Here you would typically call your booking service
        // this.bookingService.createBooking(this.bookingForm.value);
      }, 2000);
    } else {
      this.markFormGroupTouched();
    }
  }

  openGoogleCalendar(): void {
    // Open Google Calendar in new window
    const calendarUrl =
      'https://calendar.google.com/calendar/embed?src=your-calendar-id@group.calendar.google.com';
    window.open(calendarUrl, '_blank');
  }

  private markFormGroupTouched(): void {
    Object.keys(this.bookingForm.controls).forEach((key) => {
      const control = this.bookingForm.get(key);
      control?.markAsTouched();
    });
  }
}

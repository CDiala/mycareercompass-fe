import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';

interface Booking {
  id: number;
  customerName: string;
  email: string;
  serviceType: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  amount: number;
  date: string;
  assignedTo?: string;
}

interface Payment {
  id: number;
  bookingId: number;
  customerName: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  method: string;
  date: string;
  transactionId?: string;
}

interface DashboardStats {
  totalBookings: number;
  pendingBookings: number;
  completedBookings: number;
  totalRevenue: number;
  monthlyRevenue: number;
  averageRating: number;
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  activeTab = 'dashboard';
  dashboardStats: DashboardStats;
  bookings: Booking[] = [];
  payments: Payment[] = [];
  selectedBooking?: Booking;
  isEditingBooking = false;
  bookingForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.dashboardStats = {
      totalBookings: 0,
      pendingBookings: 0,
      completedBookings: 0,
      totalRevenue: 0,
      monthlyRevenue: 0,
      averageRating: 0,
    };

    this.bookingForm = this.fb.group({
      status: ['', [Validators.required]],
      assignedTo: [''],
      notes: [''],
    });
  }

  ngOnInit(): void {
    this.loadDashboardData();
    this.loadBookings();
    this.loadPayments();
  }

  loadDashboardData(): void {
    // Mock data - in real app, this would come from API
    this.dashboardStats = {
      totalBookings: 156,
      pendingBookings: 23,
      completedBookings: 133,
      totalRevenue: 15420,
      monthlyRevenue: 3240,
      averageRating: 4.9,
    };
  }

  loadBookings(): void {
    // Mock data - in real app, this would come from API
    this.bookings = [
      {
        id: 1,
        customerName: 'Sarah Johnson',
        email: 'sarah.johnson@email.com',
        serviceType: 'Professional Review',
        status: 'in-progress',
        amount: 99,
        date: '2024-01-15',
        assignedTo: 'John Smith',
      },
      {
        id: 2,
        customerName: 'Michael Chen',
        email: 'michael.chen@email.com',
        serviceType: 'Premium Review',
        status: 'completed',
        amount: 199,
        date: '2024-01-14',
        assignedTo: 'Jane Doe',
      },
      {
        id: 3,
        customerName: 'Emily Rodriguez',
        email: 'emily.rodriguez@email.com',
        serviceType: 'Basic Review',
        status: 'pending',
        amount: 49,
        date: '2024-01-16',
      },
      {
        id: 4,
        customerName: 'David Thompson',
        email: 'david.thompson@email.com',
        serviceType: 'Professional Review',
        status: 'completed',
        amount: 99,
        date: '2024-01-13',
        assignedTo: 'John Smith',
      },
      {
        id: 5,
        customerName: 'Lisa Wang',
        email: 'lisa.wang@email.com',
        serviceType: 'Premium Review',
        status: 'in-progress',
        amount: 199,
        date: '2024-01-15',
        assignedTo: 'Jane Doe',
      },
    ];
  }

  loadPayments(): void {
    // Mock data - in real app, this would come from API
    this.payments = [
      {
        id: 1,
        bookingId: 1,
        customerName: 'Sarah Johnson',
        amount: 99,
        status: 'completed',
        method: 'Credit Card',
        date: '2024-01-15',
        transactionId: 'txn_123456789',
      },
      {
        id: 2,
        bookingId: 2,
        customerName: 'Michael Chen',
        amount: 199,
        status: 'completed',
        method: 'PayPal',
        date: '2024-01-14',
        transactionId: 'txn_987654321',
      },
      {
        id: 3,
        bookingId: 3,
        customerName: 'Emily Rodriguez',
        amount: 49,
        status: 'pending',
        method: 'Credit Card',
        date: '2024-01-16',
      },
      {
        id: 4,
        bookingId: 4,
        customerName: 'David Thompson',
        amount: 99,
        status: 'completed',
        method: 'Credit Card',
        date: '2024-01-13',
        transactionId: 'txn_456789123',
      },
      {
        id: 5,
        bookingId: 5,
        customerName: 'Lisa Wang',
        amount: 199,
        status: 'completed',
        method: 'PayPal',
        date: '2024-01-15',
        transactionId: 'txn_789123456',
      },
    ];
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  editBooking(booking: Booking): void {
    this.selectedBooking = booking;
    this.bookingForm.patchValue({
      status: booking.status,
      assignedTo: booking.assignedTo || '',
      notes: '',
    });
    this.isEditingBooking = true;
  }

  updateBooking(): void {
    if (this.bookingForm.valid && this.selectedBooking) {
      // Update booking logic here
      const updatedBooking = {
        ...this.selectedBooking,
        status: this.bookingForm.value.status,
        assignedTo: this.bookingForm.value.assignedTo || undefined,
      };

      // In real app, this would be an API call
      const index = this.bookings.findIndex((b) => b.id === this.selectedBooking!.id);
      if (index !== -1) {
        this.bookings[index] = updatedBooking;
      }

      this.isEditingBooking = false;
      this.selectedBooking = undefined;
      this.bookingForm.reset();
    }
  }

  cancelEdit(): void {
    this.isEditingBooking = false;
    this.selectedBooking = undefined;
    this.bookingForm.reset();
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  getPaymentStatusColor(status: string): string {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'refunded':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}

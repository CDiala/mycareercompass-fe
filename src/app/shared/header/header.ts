import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ScrollService } from '../../services/scroll';
// import { scrollToSection } from '../../utilities/utils';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  providers: [ScrollService],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isMenuOpen = false;

  constructor(private router: Router, private scrollService: ScrollService) {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  scrollToSection(sectionId: string): void {
    // const element = document.getElementById(sectionId);
    // if (element) {
    //   element.scrollIntoView({ behavior: 'smooth' });
    // }
    this.scrollService.scrollToSection(sectionId);

    this.closeMenu();
  }

  navigateToBooking(): void {
    this.router.navigate(['/booking']);
    this.closeMenu();
  }
}

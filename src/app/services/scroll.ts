import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  constructor(private router: Router) {}

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Navigate with a fragment and let Angular handle scrolling
      this.router.navigate([''], { fragment: sectionId }).then(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // if (element) {
    //   element.scrollIntoView({ behavior: 'smooth' });
    // } else {
    //   this.router.navigate([], { fragment: sectionId }).then(() => {
    //     const target = document.getElementById(sectionId);
    //     if (target) {
    //       target.scrollIntoView({ behavior: 'smooth' });
    //     }
    //   });
    // }
  }
}

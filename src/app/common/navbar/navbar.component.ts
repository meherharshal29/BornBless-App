import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule // Enables material ink ripples and button states
    ,
    RouterLink
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  // Track state for responsive mobile menu expansion
  isMenuExpanded = false;

  /**
   * Toggles the responsive state layout for mobile drawer screens.
   */
  toggleNavigation(): void {
    this.isMenuExpanded = !this.isMenuExpanded;
  }

  /**
   * Closes the navigation drawer overlay on anchor routing execution.
   */
  closeNavigation(): void {
    this.isMenuExpanded = false;
  }
}
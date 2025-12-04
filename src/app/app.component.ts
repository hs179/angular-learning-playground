import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, RouterLink, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'angular-learning-playground';
  showNav = false; // Default to false so it doesn't flicker on load

  constructor(private router: Router) {
    // 1. Only list the routes where you want the Navbar HIDDEN
    const fullscreenRoutes = ['/login', '/'];

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        // 2. Check the URL
        const currentUrl = event.urlAfterRedirects;
        this.showNav = !fullscreenRoutes.includes(currentUrl);
      }
    });
  }
}
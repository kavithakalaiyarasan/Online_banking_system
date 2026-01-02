import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
private authService = inject(AuthService);
  private router = inject(Router);

  handleLogout(event: Event): void {
    event.preventDefault(); 
    const confirmed = window.confirm("Are you sure you want to logout?");

    if (confirmed) {
      this.authService.logout();
    }
  }
}

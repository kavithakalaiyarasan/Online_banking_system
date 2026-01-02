import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 
import { AuthService } from '../../auth.service';
@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule,RouterLink], 
  templateUrl: './login.component.html', 
  styleUrls: ['./login.component.css'] 
})
export class LoginComponent {
  username = '';
  password = '';
  message = '';
  submitted = false;

  private authService = inject(AuthService);
  private router = inject(Router); 

  onInputChange() {
    if (this.submitted) {
      this.message = '';
    }
  }

  handleLogin() {
    this.submitted = true;
    this.message = ''; 

    const credentials = {
      username: this.username,
      password: this.password,
    };

    this.authService.login(credentials).subscribe({
      next: (response: any) => {
        if (response === "Login successful") {
          this.authService.login(true); 
          this.router.navigate(['/home']); 
        } else {
          this.message = response || "Login failed.";
        }
      },
      error: (error) => {
        console.error('Login error:', error);
        this.message = "User does not exist or network error.";
      }
    });
  }
}
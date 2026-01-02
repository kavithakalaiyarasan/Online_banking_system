import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; 
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms'; 
import { AuthService } from '../../auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-signup',
   imports: [CommonModule, ReactiveFormsModule, RouterLink], 
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit, OnDestroy{
 signupForm!: FormGroup;
  
  message: string = '';
  submitted: boolean = false;
  
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder); 
  
  private formSubscription?: Subscription;
  ngOnInit(): void {
    this.initializeForm();
    this.resetForm();
  }

  initializeForm(): void {
    this.signupForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  resetForm(): void {
    this.formSubscription = this.signupForm.valueChanges.subscribe(() => {
        if (this.submitted) {
            this.message = ''; 
        }
    });
  }
  
  ngOnDestroy(): void {
    this.formSubscription?.unsubscribe();
  }
 
  handleSignup(): void {
    this.submitted = true;
    this.message = ''; 

    if (this.signupForm.invalid) {
      this.message = "Please fill out all required fields correctly.";
     
      this.signupForm.markAllAsTouched(); 
      return;
    }

    const credentials = this.signupForm.value;

    this.authService.signup(credentials).subscribe({
      next: (response: any) => {
        if (response !== "Signup successful") {
          this.message = response || "Signup failed.";
        }
      },
      error: (error) => {
        console.error('Signup error:', error);
        this.message = "An unexpected error occurred.";
      }
    });
  }
}

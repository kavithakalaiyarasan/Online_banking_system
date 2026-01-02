import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AccountService } from '../../account.service';
import { Subscription, finalize } from 'rxjs';

@Component({
  selector: 'app-view-balance',
  imports: [ReactiveFormsModule],
  templateUrl: './view-balance.component.html',
  styleUrl: './view-balance.component.css'
})
export class ViewBalanceComponent implements OnInit, OnDestroy {
private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private subscription = new Subscription();

  balanceForm!: FormGroup;
  balance: number | string | null = null;
  errorMessage: string | null = null;
  isLoading: boolean = false;


  ngOnInit(): void {
    this.balanceForm = this.fb.group({
      accountNumber: ['', Validators.required],
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  handleSubmit(): void {
    this.balance = null;
    this.errorMessage = null;
    this.isLoading = true;

    if (this.balanceForm.invalid) {
      this.balanceForm.markAllAsTouched();
      this.isLoading = false;
      this.errorMessage = 'Please enter a valid account number.';
      return;
    }

    const accountNumber = this.balanceForm.value.accountNumber;

    this.subscription.add(
      this.accountService.getBalance(accountNumber).pipe(
      
        finalize(() => {
          this.isLoading = false;
        })
      ).subscribe({
        next: (response) => {
          this.balance = response; 
          this.errorMessage = null;
        },
        error: (error) => {
          console.error('Balance fetch error:', error);
          if (error.error && typeof error.error === 'string') {
             
            this.errorMessage = "Error: " + error.error;
          } else {
            this.errorMessage = "Unable to fetch balance. Server error.";
          }
          this.balance = null;
        }
      })
    );
  }
}

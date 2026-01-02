import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize, Subscription, tap } from 'rxjs';
import { AccountService } from '../../account.service';

@Component({
  selector: 'app-deposit',
  imports: [ReactiveFormsModule],
  templateUrl: './deposit.component.html',
  styleUrl: './deposit.component.css'
})
export class DepositComponent implements OnInit, OnDestroy {
private fb = inject(FormBuilder);
  private depositService = inject(AccountService);
  private subscription = new Subscription();

  depositForm!: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;
  

  ngOnInit(): void {
    this.depositForm = this.fb.group({
      accountNumber: ['', Validators.required],
      depositAmount: ['', [Validators.required, Validators.min(0.01)]], 
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  handleSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';
    this.isLoading = true;

    if (this.depositForm.invalid) {
      this.depositForm.markAllAsTouched();
      this.isLoading = false;
      this.errorMessage = 'Please fix the form errors before submitting.';
      return;
    }

    const { accountNumber, depositAmount } = this.depositForm.value;
    
    const amount = parseFloat(depositAmount);
console.log('Account Number:', accountNumber, typeof accountNumber); // Should be 'string'
console.log('Deposit Amount:', amount, typeof amount);
    this.subscription.add(
      this.depositService.deposit(accountNumber, amount).pipe(
        tap(() => {
          this.successMessage = 'Deposit successful! ';
          this.depositForm.reset();
          
          setTimeout(() => {
            this.successMessage = '';
          }, 5000);
        }),
        finalize(() => {
          this.isLoading = false;
        })
      ).subscribe({
        error: (error: any) => {
          console.error('Deposit failed:', error);
          this.errorMessage = 'Deposit failed. Please check the account number and try again.';
          this.successMessage = '';
        }
      })
    );
  }
}

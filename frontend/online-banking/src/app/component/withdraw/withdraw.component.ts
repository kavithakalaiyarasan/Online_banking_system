import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AccountService } from '../../account.service';
import { Subscription, finalize, tap } from 'rxjs';

@Component({
  selector: 'app-withdraw',
  imports: [ReactiveFormsModule],
  templateUrl: './withdraw.component.html',
  styleUrl: './withdraw.component.css'
})
export class WithdrawComponent implements OnInit, OnDestroy {
private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private subscription = new Subscription();

  withdrawForm!: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  ngOnInit(): void {
    this.withdrawForm = this.fb.group({
      accountNumber: ['', Validators.required],
      withdrawAmount: ['', [Validators.required, Validators.min(0.01)]], 
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  handleSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';
    this.isLoading = true;

    if (this.withdrawForm.invalid) {
      this.withdrawForm.markAllAsTouched();
      this.isLoading = false;
      this.errorMessage = 'Please fix the form errors before submitting.';
      return;
    }

    const { accountNumber, withdrawAmount } = this.withdrawForm.value;
    const amount = parseFloat(withdrawAmount);

    this.subscription.add(
      this.accountService.withdraw(accountNumber, amount).pipe(
        tap((response: string) => {
          this.successMessage = response; // The backend response string
          this.errorMessage = '';
          this.withdrawForm.reset();

          setTimeout(() => {
            this.successMessage = '';
          }, 5000);
        }),

        finalize(() => {
          this.isLoading = false;
        })
      ).subscribe({
        error: (error) => {
          console.error('Withdrawal error:', error);
          const message = error.error || 'Withdrawal failed. Please check balance and try again.';
          this.errorMessage = "Withdrawal failed: " + message;
          this.successMessage = '';
        }
      })
    );
  }
}

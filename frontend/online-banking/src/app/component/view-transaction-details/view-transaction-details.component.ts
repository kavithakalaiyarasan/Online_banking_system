import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize, Subscription } from 'rxjs';
import { Transaction } from '../../account.service';
import { AccountService } from '../../account.service';

@Component({
  selector: 'app-view-transaction-details',
  imports: [ReactiveFormsModule],
  templateUrl: './view-transaction-details.component.html',
  styleUrl: './view-transaction-details.component.css'
})
export class ViewTransactionDetailsComponent implements OnInit, OnDestroy {
 private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private subscription = new Subscription();

  transactionForm!: FormGroup;
  transactions: Transaction[] = [];
  errorMessage: string = '';
  isLoading: boolean = false;

  ngOnInit(): void {
    this.transactionForm = this.fb.group({
      accountNumber: ['', Validators.required],
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  handleSubmit(): void {
    this.transactions = [];
    this.errorMessage = '';
    this.isLoading = true;

    if (this.transactionForm.invalid) {
      this.transactionForm.markAllAsTouched();
      this.isLoading = false;
      this.errorMessage = 'Please enter a valid account number.';
      return;
    }

    const accountNumber = this.transactionForm.value.accountNumber;

    this.subscription.add(
      this.accountService.getTransactions(accountNumber).pipe(
        finalize(() => {
          this.isLoading = false;
        })
      ).subscribe({
        next: (data) => {
          this.transactions = data;
          this.errorMessage = '';
          if (data.length === 0) {
            this.errorMessage = 'No transactions found for this account.';
          }
        },
        error: (error) => {
          console.error('Transaction fetch error:', error);
          const serverMessage = error.error?.message || error.message;
          this.errorMessage = serverMessage.includes('Failed to fetch') 
                              ? 'Failed to fetch transactions. Check the account number.' 
                              : serverMessage;
          this.transactions = [];
        }
      })
    );
  }
}

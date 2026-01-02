import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AccountService } from '../../account.service';
import { Subscription, finalize, tap } from 'rxjs';

@Component({
  selector: 'app-transfer',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './transfer.component.html',
  styleUrl: './transfer.component.css'
})
export class TransferComponent implements OnInit, OnDestroy{
private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private subscription = new Subscription();
  transferForm!: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;
  get f() { return this.transferForm.controls; }

  ngOnInit(): void {
    this.transferForm = this.fb.group({
      fromAccountNumber: ['', Validators.required],
      toAccountNumber: ['', Validators.required],
      transferAmount: ['', [Validators.required, Validators.min(0.01)]], 
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  handleSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';
    this.isLoading = true;

    if (this.transferForm.invalid) {
      this.transferForm.markAllAsTouched();
      this.isLoading = false;
      this.errorMessage = 'Please fix the form errors before submitting.';
      return;
    }

    const { fromAccountNumber, toAccountNumber, transferAmount } = this.transferForm.value;
    const amount = parseFloat(transferAmount);

    this.subscription.add(
      this.accountService.transferFunds(fromAccountNumber, toAccountNumber, amount).pipe(
        tap((response: string) => {
          this.successMessage = response;
          this.transferForm.reset();
          
          setTimeout(() => {
            this.successMessage = '';
          }, 5000);
        }),
        finalize(() => {
          this.isLoading = false;
        })
      ).subscribe({
        error: (error:any) => {
          console.error('Transfer error:', error);
          const message = error.error || 'Transfer failed. Please check the account numbers and amount.';
          this.errorMessage = message;
          this.successMessage = '';
        }
      })
    );
  }
}

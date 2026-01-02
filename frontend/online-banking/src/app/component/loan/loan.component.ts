import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Subscription, finalize } from 'rxjs';
import { AccountService, Loan } from '../../account.service';
@Component({
  selector: 'app-loan',
  imports: [ReactiveFormsModule],
  templateUrl: './loan.component.html',
  styleUrl: './loan.component.css'
})
export class LoanComponent implements OnInit, OnDestroy {
private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private subscription = new Subscription();

  loanForm!: FormGroup;
  loans: Loan[] = [];
  isLoadingLoans: boolean = false;
  isSubmitting: boolean = false;


  ngOnInit(): void {
    this.loanForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(1000)]],
      term: ['', [Validators.required, Validators.min(6), Validators.max(60)]] // Example validation
    });

    this.fetchLoans();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  fetchLoans(): void {
    this.isLoadingLoans = true;
    this.subscription.add(
      this.accountService.fetchLoans().pipe(
        finalize(() => this.isLoadingLoans = false)
      ).subscribe({
        next: (data) => {
          this.loans = data;
        },
        error: (error) => {
          console.error('Error fetching loans:', error);
         
        }
      })
    );
  }

  handleApplyLoan(): void {
    if (this.loanForm.invalid) {
      this.loanForm.markAllAsTouched();
      return;
    }
    
    this.isSubmitting = true;
    const { amount, term } = this.loanForm.value;
    
    const payload = {
        amount: parseFloat(amount),
        term: parseInt(term)
    };

    this.subscription.add(
      this.accountService.applyLoan(payload).pipe(
        finalize(() => this.isSubmitting = false)
      ).subscribe({
        next: () => {
          this.loanForm.reset();
          alert('Loan application submitted successfully! ✅');
          this.fetchLoans(); 
        },
        error: (error) => {
          console.error('Error submitting loan:', error);
          alert('Failed to submit loan. Please try again.');
        }
      })
    );
  }
}

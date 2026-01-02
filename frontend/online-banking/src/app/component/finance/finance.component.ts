import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AccountService, Expense, Goal } from '../../account.service';
@Component({
  selector: 'app-finance',
  imports: [ReactiveFormsModule],
  templateUrl: './finance.component.html',
  styleUrl: './finance.component.css'
})
export class FinanceComponent implements OnInit, OnDestroy {

private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private subscription = new Subscription();

  expenseForm!: FormGroup;
  goalForm!: FormGroup;
  expenses: Expense[] = [];
  goals: Goal[] = [];

  ngOnInit(): void {
    this.expenseForm = this.fb.group({
      desc: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(0.01)]]
    });

    this.goalForm = this.fb.group({
      goalName: ['', Validators.required],
      goalTarget: ['', [Validators.required, Validators.min(1)]]
    });

    this.fetchExpenses();
    this.fetchGoals();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  fetchExpenses(): void {
    this.subscription.add(
      this.accountService.fetchExpenses().subscribe(data => {
        this.expenses = data;
      })
    );
  }

  fetchGoals(): void {
    this.subscription.add(
      this.accountService.fetchGoals().subscribe(data => {
        this.goals = data;
      })
    );
  }

  addExpense(): void {
    if (this.expenseForm.invalid) {
      this.expenseForm.markAllAsTouched();
      return;
    }

    const { desc, amount } = this.expenseForm.value;
    
    this.subscription.add(
      this.accountService.addExpense(desc, parseFloat(amount)).subscribe({
        next: () => {
          this.expenseForm.reset();
          this.fetchExpenses(); 
        },
        error: (err) => console.error('Failed to add expense:', err)
      })
    );
  }

  addGoal(): void {
    if (this.goalForm.invalid) {
      this.goalForm.markAllAsTouched();
      return;
    }

    const { goalName, goalTarget } = this.goalForm.value;

    this.subscription.add(
      this.accountService.addGoal(goalName, parseFloat(goalTarget)).subscribe({
        next: () => {
          this.goalForm.reset();
          this.fetchGoals(); 
        },
        error: (err) => console.error('Failed to add goal:', err)
      })
    );
  }
  
  // Getter convenience methods for validation in template
  get expenseControls() { return this.expenseForm.controls; }
  get goalControls() { return this.goalForm.controls; }
}

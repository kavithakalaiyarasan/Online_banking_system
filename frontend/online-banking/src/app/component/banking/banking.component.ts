import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

interface Operation {
  id: number;
  title: string;
  route: string;
  iconPath: string; 
}

@Component({
  selector: 'app-banking',
  imports: [],
  templateUrl: './banking.component.html',
  styleUrl: './banking.component.css'
})
export class BankingComponent {
private router = inject(Router);

operations: Operation[] = [
    { id: 1, title: 'Create Account', route: '/accounts', iconPath: 'bank.png' },
    { id: 2, title: 'Deposit', route: '/deposit', iconPath: 'deposit.png' },
    { id: 3, title: 'Transfer Funds', route: '/transfer', iconPath: 'transfer.png' },
    { id: 4, title: 'View Balance', route: '/balance', iconPath: 'view_balance.png' },
    { id: 5, title: 'View Transactions', route: '/transactions', iconPath: 'transaction.png' },
    { id: 6, title: 'Withdraw', route: '/withdraw', iconPath: 'withdraw.png' },
  ];

  handleClick(route: string): void {
    this.router.navigate([route]);
  }
}

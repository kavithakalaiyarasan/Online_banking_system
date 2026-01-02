import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { LoginComponent } from './component/login/login.component';
import { SignupComponent } from './component/signup/signup.component';
import { HomeComponent } from './component/home/home.component';
import { AboutComponent } from './component/about/about.component';
import { ServiceComponent } from './component/service/service.component';
import { BankingComponent } from './component/banking/banking.component';
import { CreateAccountComponent } from './component/create-account/create-account.component';
import { DepositComponent } from './component/deposit/deposit.component';
import { TransferComponent } from './component/transfer/transfer.component';
import { WithdrawComponent } from './component/withdraw/withdraw.component';
import { ViewBalanceComponent } from './component/view-balance/view-balance.component';
import { ViewTransactionDetailsComponent } from './component/view-transaction-details/view-transaction-details.component';
import { FinanceComponent } from './component/finance/finance.component';
import { LoanComponent } from './component/loan/loan.component';

const authGuard = () => {
  const authService = inject(AuthService);
  return authService.isAuthenticated() ? true : authService.router.createUrlTree(['/']);
};

const publicGuard = () => {
  const authService = inject(AuthService);
  return authService.isAuthenticated() ? authService.router.createUrlTree(['/home']) : true;
};
export const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
    canActivate: [publicGuard] 
  },

  {
    path: 'signup',
    component: SignupComponent,
    canActivate: [publicGuard] 
  },

  {
    path: 'home',
    component: HomeComponent,
    canActivate: [authGuard] 
  },
   {
    path: 'about',
    component: AboutComponent,
    canActivate: [authGuard]
  },
  {
    path: 'services',
    component: ServiceComponent,
    canActivate: [authGuard]
  },
  {
    path: 'banking-operation',
    component: BankingComponent,
    canActivate: [authGuard]
  },
  { path: 'accounts', component: CreateAccountComponent, canActivate: [authGuard] },
  { path: 'deposit', component: DepositComponent, canActivate: [authGuard] },
  { path: 'transfer', component: TransferComponent, canActivate: [authGuard] },
  { path: 'withdraw', component: WithdrawComponent, canActivate: [authGuard] },
  { path: 'balance', component: ViewBalanceComponent, canActivate: [authGuard] },
  { path: 'transactions', component: ViewTransactionDetailsComponent, canActivate: [authGuard] },
   { path: 'personal-finance', component: FinanceComponent, canActivate: [authGuard] },
  { path: 'personal-loan', component: LoanComponent, canActivate: [authGuard] },
];

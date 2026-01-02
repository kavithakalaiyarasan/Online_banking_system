import { Component, inject , OnInit} from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountService } from '../../account.service';

@Component({
  selector: 'app-create-account',
  imports: [ReactiveFormsModule],
  templateUrl: './create-account.component.html',
  styleUrl: './create-account.component.css'
})
export class CreateAccountComponent implements OnInit {
 private fb = inject(FormBuilder);
  private accountService = inject(AccountService);

  accountForm!: FormGroup;
  successMessage: string = '';
  accountNumber: string | null = null;

  ngOnInit(): void {
    this.accountForm = this.fb.group({
      name: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10,15}$')]], // Simple mobile number validation
      email: ['', [Validators.required, Validators.email]],
      deposit: ['', [Validators.required, Validators.min(1000)]], // Enforcing minimum deposit
      type: ['', Validators.required],
    });
    
  }

   handleSubmit(): void {
    this.successMessage = '';
    this.accountNumber = null;

    if (this.accountForm.invalid) {
      this.accountForm.markAllAsTouched();
      alert('Please fill out all required fields correctly.');
      return;
    }

    const payload = {
        ...this.accountForm.value,
        deposit: parseFloat(this.accountForm.value.deposit)
    };

    this.accountService.createAccount(payload).subscribe({
      next: (response) => {
        this.successMessage = 'Your account has been successfully created!';
        this.accountNumber = response.accountNumber;
        this.accountForm.reset({ type: '' }); 
      },
      error: (error) => {
      
        console.error('Error creating account:', error);
        alert("Error creating account: " + (error.error?.message || 'Please try again.'));
      }
    });
  }
}

import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Account } from '../../services/account';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  name = '';
  email = '';
  password = '';
  errorMessage = signal('');
  successMessage = signal('');

  constructor(private account: Account, private router: Router) {}

  onSubmit() {
    this.errorMessage.set('');
    
    this.account.register(this.name, this.email, this.password).subscribe({
      next: () => {
  this.successMessage.set('Account created! Redirecting to login...');
  setTimeout(() => this.router.navigate(['/login']), 1500);
  },
      error: (err) => this.errorMessage.set(err.error?.message || 'Registration failed.')
    });
  }
}
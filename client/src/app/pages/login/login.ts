import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Account } from '../../services/account';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  errorMessage = signal('');

  constructor(private account: Account, private router: Router) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  onSubmit() {
    this.errorMessage.set('');
    this.account.login(this.email, this.password).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        window.location.href = 'https://infr3120-fall26-project-bp46.onrender.com/';
      },
      error: (err) => this.errorMessage.set(err.error?.message || 'Login failed.')
    });
  }
}
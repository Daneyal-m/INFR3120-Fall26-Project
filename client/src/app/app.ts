import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('client');


isLoggedIn(): boolean {
  return !!localStorage.getItem('token');
}

logout(): void {
  fetch('https://infr3120-fall26-project-bp46.onrender.com/api/auth/logout', {
    method: 'GET',
    credentials: 'include'
  })
  .finally(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  });

}
 
  }
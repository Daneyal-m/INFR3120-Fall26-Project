import { Component } from '@angular/core';
import { TicketService } from '../../services/ticket';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-submit',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './submit.html'
})
export class Submit {
  ticket = { title: '', category: '', location: '', priority: '', description: '' };

  constructor(private ticketService: TicketService, private router: Router) {}

  onSubmit() {
    // 1. Send data to the backend
    fetch('http://localhost:3000/tickets/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this.ticket)
    })
    .then(response => {
      if (response.ok) {
        // 2. Wait 1 second to guarantee MongoDB saves it, then hard reload
        setTimeout(() => {
          window.location.href = 'http://localhost:4200/';
        }, 1000); 
      }
    })
    .catch(err => console.error("Error saving:", err));
  }
}
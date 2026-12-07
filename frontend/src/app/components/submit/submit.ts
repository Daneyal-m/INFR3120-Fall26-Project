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
    this.ticketService.createTicket(this.ticket).subscribe(() => {
      window.location.href = 'http://localhost:4200/';
    });
  }
}
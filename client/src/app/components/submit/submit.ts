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

//hold data
export class Submit {
  ticket = { title: '', category: '', location: '', priority: '', description: '' };

  //inject ticketservice and router
  constructor(private ticketService: TicketService, private router: Router) {}

  //runwhen submit, send to backend and mongodb. send user back to home page
  onSubmit() {
    this.ticketService.createTicket(this.ticket).subscribe(() => {
      setTimeout(() => {
        window.location.href = 'http://localhost:4200/';
      }, 500); 
    });
  }
}
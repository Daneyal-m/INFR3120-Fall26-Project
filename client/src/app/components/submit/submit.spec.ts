//import angular
import { Component } from '@angular/core';
import { TicketService } from '../../services/ticket';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

//component setup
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

  //runs when submit, send ticket to backend
  onSubmit() {
    this.ticketService.createTicket(this.ticket).subscribe(() => {
      //save to mongodb and send user to home page
      setTimeout(() => {
        window.location.href = 'http://localhost:4200/';
      }, 500); 
    });
  }
}
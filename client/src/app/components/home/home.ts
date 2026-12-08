//import angular
import { Component, OnInit, signal } from '@angular/core';
import { TicketService } from '../../services/ticket';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html'
})

//signal to hold ticket
export class Home implements OnInit {
  tickets = signal<any[]>([]);

  constructor(private ticketService: TicketService) { }

  //run when page load
  ngOnInit() {
    this.loadTickets();
  }

  //fetched data form backend
  loadTickets() {
    this.ticketService.getTickets().subscribe({
      next: (data) => this.tickets.set(data),
      error: (err) => console.error('HTTP Error:', err)
    });
  }

  //delete ticket
  onDelete(id: string) {
    if (confirm('Are you sure?')) {
      this.ticketService.deleteTicket(id).subscribe({
        next: () => {
          // If successful (user is logged in), reload the page
          window.location.href = 'http://localhost:4200/';
        },
        error: (err) => {
          // If blocked (401), show a popup
          if (err.status === 401) {
            alert("You must be logged in to delete a ticket!");
          } else {
            alert("An error occurred while deleting.");
          }
        }
      });
    }
  }
}
import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../services/ticket';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html'
})
export class Home implements OnInit {
  // Explicitly type it as an array of any
  tickets: any[] = []; 
  
  constructor(private ticketService: TicketService) { }

  ngOnInit() { 
    this.loadTickets(); 
  }

  loadTickets() {
    this.ticketService.getTickets().subscribe({
      next: (data) => {
        // Print exactly what Angular receives to the browser console
        console.log("Angular received this data:", data);
        this.tickets = data;
        console.log("Tickets array length is now:", this.tickets.length);
      },
      error: (err) => {
        console.error("HTTP Error:", err);
      }
    });
  }

  onDelete(id: string) {
    if (confirm('Are you sure?')) {
      this.ticketService.deleteTicket(id).subscribe(() => {
        this.loadTickets();
      });
    }
  }
}
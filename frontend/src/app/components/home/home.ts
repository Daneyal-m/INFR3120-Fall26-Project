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
  tickets: any[] = [];
  
  constructor(private ticketService: TicketService) { }

  ngOnInit() { 
    this.loadTickets(); 
  }

  loadTickets() {
    this.ticketService.getTickets().subscribe(data => {
      this.tickets = data;
    });
  }

  onDelete(id: string) {
    if (confirm('Are you sure?')) {
      this.ticketService.deleteTicket(id).subscribe(() => {
        window.location.href = 'http://localhost:4200/';
      });
    }
  }
}
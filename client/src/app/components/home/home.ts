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
export class Home implements OnInit {
  // a signal tells Angular to redraw the table when the data changes
  tickets = signal<any[]>([]);

  constructor(private ticketService: TicketService) { }

  ngOnInit() {
    this.loadTickets();
  }

  loadTickets() {
    this.ticketService.getTickets().subscribe({
      next: (data) => this.tickets.set(data),
      error: (err) => console.error('HTTP Error:', err)
    });
  }

  onDelete(id: string) {
    if (confirm('Are you sure?')) {
      this.ticketService.deleteTicket(id).subscribe(() => this.loadTickets());
    }
  }
}
import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../services/ticket';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit.html'
})
export class Edit implements OnInit {
  ticket: any = {};
  
  // Make sure the variable name matches what you use below (I'm using 'service' here)
  constructor(
    private service: TicketService, 
    private route: ActivatedRoute, 
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { 
      this.service.getTicket(id).subscribe(data => this.ticket = data); 
    }
  }

  onSubmit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      // 1. Send update to backend
      fetch(`http://localhost:3000/tickets/edit/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.ticket)
      })
      .then(response => {
        if (response.ok) {
          // 2. Wait 1 second, then hard reload
          setTimeout(() => {
            window.location.href = 'http://localhost:4200/';
          }, 1000);
        }
      })
      .catch(err => console.error("Error updating:", err));
    }
  }
}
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

//hold the ticket data
export class Edit implements OnInit {
  ticket: any = {};
  
  constructor(private service: TicketService, private route: ActivatedRoute, private router: Router) {}

  //runs thwn page load and fetch the ticket data from the backend
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { this.service.getTicket(id).subscribe(data => this.ticket = data); }
  }

  onSubmit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { 
      this.service.updateTicket(id, this.ticket).subscribe({
        next: () => {
          // If successful, reload the page to go back home
          window.location.href = 'http://localhost:4200/';
        },
        error: (err) => {
          // If blocked by the backend middleware (401), show a popup
          if (err.status === 401) {
            alert("You must be logged in to edit a ticket!");
          } else {
            alert("An error occurred while updating.");
          }
        }
      }); 
    }
  }
}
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

  //runs when  update ticket, get is and update to the backend
  onSubmit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { 
      this.service.updateTicket(id, this.ticket).subscribe(() => {
        // Wait 500ms, then hard reload the browser
        setTimeout(() => {
          window.location.href = 'http://localhost:4200/';
        }, 500);
      }); 
    }
  }
}
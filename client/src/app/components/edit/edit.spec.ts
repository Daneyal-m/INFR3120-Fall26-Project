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

//create an empty object to hold ticket
export class Edit implements OnInit {
  ticket: any = {};
  
  constructor(private service: TicketService, private route: ActivatedRoute, private router: Router) {}

  //runs when page load, and get a ticket id
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { this.service.getTicket(id).subscribe(data => this.ticket = data); }
  }

  //runs when doing update ticket, and get id 
  onSubmit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { 
      this.service.updateTicket(id, this.ticket).subscribe(() => {
        window.location.href = 'http://localhost:4200/';
      }); 
    }
  }
}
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
  
  constructor(private service: TicketService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { this.service.getTicket(id).subscribe(data => this.ticket = data); }
  }

  onSubmit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { 
      this.service.updateTicket(id, this.ticket).subscribe(() => {
        window.location.href = 'http://localhost:4200/';
      }); 
    }
  }
}
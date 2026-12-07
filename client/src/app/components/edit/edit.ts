import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit.html'
})
export class Edit implements OnInit {
  ticket: any = {};
  
  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { 
      fetch(`http://localhost:3000/tickets/edit/${id}`)
        .then(response => response.json())
        .then(data => this.ticket = data);
    }
  }

  onSubmit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { 
      fetch(`http://localhost:3000/tickets/edit/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(this.ticket)
      })
      .then(response => {
        if (response.ok) {
          setTimeout(() => {
            window.location.href = 'http://localhost:4200/';
          }, 500);
        }
      });
    }
  }
}
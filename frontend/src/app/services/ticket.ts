import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private apiUrl = 'http://localhost:3000/tickets';

  constructor(private http: HttpClient) { }

  getTickets() { 
    // Revert to the simple GET request. No custom headers.
    return this.http.get<any[]>(this.apiUrl); 
  }
  
  getTicket(id: string) { return this.http.get<any>(`${this.apiUrl}/edit/${id}`); }
  createTicket(ticket: any) { return this.http.post(`${this.apiUrl}/add`, ticket); }
  updateTicket(id: string, ticket: any) { return this.http.put(`${this.apiUrl}/edit/${id}`, ticket); }
  deleteTicket(id: string) { return this.http.delete(`${this.apiUrl}/delete/${id}`); }
}
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BookRentalRequest } from '../models/book-rental-request.model';

@Injectable({
  providedIn: 'root'
})
export class BookrentalrequestService {

  private baseUrl : String='https://ide-ccdbcebbaefbedfceedcdaacbaba.project.examly.io/proxy/8080//api/bookrentalrequest';

  constructor(private http : HttpClient) { }

  private createAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getAllBookRentalRequests(): Observable<BookRentalRequest[]>{
    return this.http.get<BookRentalRequest[]>(`${this.baseUrl}` , {
      headers: this.createAuthHeaders()
    });
  }

  getBookRentalRequestsByUserId(userId: number): Observable<BookRentalRequest[]>{
    return this.http.get<BookRentalRequest[]>(`${this.baseUrl}/user/${userId}` , {
      headers: this.createAuthHeaders()
    });
  }

  getBookRentalRequestById(rentalId: number): Observable<BookRentalRequest>{
    return this.http.get<BookRentalRequest>(`${this.baseUrl}/${rentalId}` , {
      headers: this.createAuthHeaders()
    });
  }

  addBookRentalRequest(request: BookRentalRequest): Observable<BookRentalRequest>{
    return this.http.post<BookRentalRequest>(`${this.baseUrl}` , request , {
      headers: this.createAuthHeaders()
    });
  }

  updateBookRentalRequest(rentalId: number, request: BookRentalRequest): Observable<BookRentalRequest>{
    return this.http.put<BookRentalRequest>(`${this.baseUrl}/${rentalId}` , request , {
      headers: this.createAuthHeaders()
    });
  }

  deleteBookRentalRequest(rentalId: number): Observable<void>{
    return this.http.delete<void>(`${this.baseUrl}/${rentalId}` , {
      headers: this.createAuthHeaders()
    });
  }
}

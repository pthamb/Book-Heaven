import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Book } from '../models/book.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  constructor(private http:HttpClient) { }

  private createAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }
 baseUrl:string='https://ide-ebfbaaccbfefcafcdfceedcdaacbaba.project.examly.io/proxy/8080/api';

  getAllBooks(): Observable<Book[]>{
    return this.http.get<Book[]>(`${this.baseUrl}/books`,{headers: this.createAuthHeaders()});
  }

  getBookById(bookId: number): Observable<Book>{
    return this.http.get<Book>(`${this.baseUrl}/books/${bookId}`,{headers: this.createAuthHeaders()})
  }

  addBook(book: Book): Observable<Book>{
    return this.http.post<Book>(`${this.baseUrl}/books`,book,{headers: this.createAuthHeaders()});
  }

  updateBook(bookId: number, book: Book): Observable<Book>{
    return this.http.put<Book>(`${this.baseUrl}/books/${bookId}`,book,{headers: this.createAuthHeaders()});
  }

  deleteBook(bookId: number): Observable<void>{
    return this.http.delete<void>(`${this.baseUrl}/books/${bookId}`,{headers: this.createAuthHeaders()})
  }






}

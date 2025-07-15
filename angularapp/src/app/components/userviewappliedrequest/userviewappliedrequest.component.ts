import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookRentalRequest } from 'src/app/models/book-rental-request.model';
import { Book } from 'src/app/models/book.model';

@Component({
  selector: 'app-userviewappliedrequest',
  templateUrl: './userviewappliedrequest.component.html',
  styleUrls: ['./userviewappliedrequest.component.css']
})
export class UserviewappliedrequestComponent implements OnInit {


  rentalRequest: BookRentalRequest;
  book: Book;
  requests: BookRentalRequest[] = [];
  filteredRequests: BookRentalRequest[] = [];
  searchQuery: string = '';

  
  selectedRequest: BookRentalRequest | null = null;
  showModal: boolean = false;

  
  showDeleteConfirm: boolean = false;
  confirmDeleteIndex: number | null = null;


  constructor(private rt: Router) {
    const nav = this.rt.getCurrentNavigation();
    this.rentalRequest = nav?.extras?.state?.['rentalRequest'];
    this.book = nav?.extras?.state?.['book'];

    if (this.rentalRequest) {
      this.requests.push(this.rentalRequest);
      this.filteredRequests = [...this.requests];
    }
  }


  // constructor() { }

  ngOnInit(): void {
  }


  filterRequests(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredRequests = this.requests.filter(req =>
      this.book.title?.toLowerCase().includes(query)
    );
  }


  showMore(request: BookRentalRequest): void {
    this.selectedRequest = request;
    this.showModal = true;
  }

  
  closeModal(): void {
    this.showModal = false;
  }



  deleteRequest(index: number): void {
    this.confirmDeleteIndex = index;
    this.showDeleteConfirm = true;
  }

  confirmDelete(): void {
    if (this.confirmDeleteIndex !== null) {
      const deletedRequest = this.requests[this.confirmDeleteIndex];
      if (deletedRequest.bookId === this.book.bookId) {
        this.book.isAvailable = true;
      }
      this.requests.splice(this.confirmDeleteIndex, 1);
      this.filteredRequests = [...this.requests];
      this.confirmDeleteIndex = null;
      this.showDeleteConfirm = false;
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookRentalRequest } from 'src/app/models/book-rental-request.model';
import { Book } from 'src/app/models/book.model';

@Component({
  selector: 'app-useraddrequest',
  templateUrl: './useraddrequest.component.html',
  styleUrls: ['./useraddrequest.component.css']
})
export class UseraddrequestComponent implements OnInit {

  book: Book;
  showSuccessModal: boolean;

  // constructor(private rt: Router) {
  //   const nav = this.rt.getCurrentNavigation();
  //   this.book = nav?.extras?.state?.['book'];
  // }

  rentalRequest: BookRentalRequest;

  constructor(private rt: Router) {
    const nav = this.rt.getCurrentNavigation();
    this.book = nav?.extras?.state?.['book'];
  
    this.rentalRequest = {
      userId: 101, // or get from auth service
      bookId: this.book.bookId!,
      requestDate: new Date().toISOString().split('T')[0],
      returnDate: '',
      status: 'Pending',
      comments: '',
    };
  }


  ngOnInit(): void {
  }

  submitForm(form: any): void {
    if (form.valid) {
      this.rentalRequest.returnDate = form.value.returnDate;
      this.rentalRequest.comments = form.value.comments

      this.book.isAvailable = false;
      this.showSuccessModal = true;
    }
  }

  closeSuccessModal(): void {
    this.showSuccessModal = false;
  }

  // redirectToAppliedRequests(): void {
  //   this.rt.navigate(['/userviewappliedrequest']);
  // }

  redirectToAppliedRequests(): void {
    this.rt.navigate(['/userviewappliedrequest'], {
      state: { 
        rentalRequest: this.rentalRequest , 
        book: this.book
      }
    });
  }
  

  goBack(): void {
    this.rt.navigate(['/userviewbooks']);
  }
}


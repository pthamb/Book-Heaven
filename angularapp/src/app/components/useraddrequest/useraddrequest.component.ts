import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserStoreService } from 'src/app/heplers/user-store.service';
import { BookRentalRequest } from 'src/app/models/book-rental-request.model';
import { Book } from 'src/app/models/book.model';
import { AuthService } from 'src/app/services/auth.service';
import { BookrentalrequestService } from 'src/app/services/bookrentalrequest.service';

@Component({
  selector: 'app-useraddrequest',
  templateUrl: './useraddrequest.component.html',
  styleUrls: ['./useraddrequest.component.css']
})
export class UseraddrequestComponent implements OnInit {

  book: Book;
  showSuccessModal: boolean = false;
  rentalRequest: BookRentalRequest;

  constructor(
    private rt: Router,
    private authService: AuthService,
    private userStore: UserStoreService,
    private bookrentalrequest: BookrentalrequestService
  ) {
    const nav = this.rt.getCurrentNavigation();
    this.book = nav?.extras?.state?.['book'];

    const user = this.userStore.authUser;

    // Initialize rentalRequest as per your model
    this.rentalRequest = {
      user: {
        userId: user?.userId!,
        username: user?.username!
      },
      book: {
        bookId: this.book.bookId!,
        title: this.book.title,
        author: this.book.author,
        isAvailable:this.book.available,
        coverImage:this.book.coverImage
      },
      requestDate: new Date().toISOString().split('T')[0],
      returnDate: '',
      status: 'Pending',
      comments: ''
    };
  }

  ngOnInit(): void {}

  submitForm(form: any): void {
    if (form.valid) {
      this.rentalRequest.returnDate = form.value.returnDate;
      this.rentalRequest.comments = form.value.comments;

      // this.rentalRequest.book.available= this.book.available;
      this.bookrentalrequest.addBookRentalRequest(this.rentalRequest).subscribe({
        next: (res) => {
          console.log('Rental request submitted successfully', res);
          // this.book.available = false;
          this.rentalRequest.book.isAvailable=false;
          this.showSuccessModal = true;
        },
        error: (err) => {
          console.error('Error submitting rental request', err);
          alert('Failed to submit rental request.');
        }
      });
    }
  }

  closeSuccessModal(): void {
    this.showSuccessModal = false;
  }

  redirectToAppliedRequests(): void {
    this.rt.navigate(['/userviewApplied'], {
      state: {
        rentalRequest: this.rentalRequest,
        book: this.book
      }
    });
  }

  goBack(): void {
    this.rt.navigate(['/userviewbooks']);
  }
}


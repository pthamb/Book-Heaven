import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserStoreService } from 'src/app/heplers/user-store.service';
import { BookRentalRequest } from 'src/app/models/book-rental-request.model';
import { Book } from 'src/app/models/book.model';
import { AuthService } from 'src/app/services/auth.service';
import { BookService } from 'src/app/services/book.service';
import { BookrentalrequestService } from 'src/app/services/bookrentalrequest.service';

@Component({
  selector: 'app-userviewbooks',
  templateUrl: './userviewbooks.component.html',
  styleUrls: ['./userviewbooks.component.css']
})
export class UserviewbooksComponent implements OnInit {

  // viewBooks : Book[] = [];
  // filteredBooks : Book[] = [];
  // selectedBookCover: string | null = null;
  // searchText : string = '';

  // constructor(private bookService : BookService , private rt : Router) { }

  // ngOnInit(): void {
  //   this.getAllBooks();
  // }

  // getAllBooks(){
  //   this.bookService.getAllBooks().subscribe((response) => {
  //     this.viewBooks = response;
  //     this.filteredBooks = response;
  //   });
  // }

  // searchBooks(){
  //   if(this.searchText === ''){
  //     this.filteredBooks = this.viewBooks;
  //   }
  //   else{
  //     const text = this.searchText.toLowerCase();
  //     this.filteredBooks = this.viewBooks.filter(book => book.title.toLowerCase().includes(text) || book.author.toLowerCase().includes(text) || book.genre.toLowerCase().includes(text));
  //   }
  // }

  
  // rentBook(book: Book): void {
  //   // if (book.isAvailable) {
  //   //   book.isAvailable = false;
  //   //   alert(`You have rented "${book.title}"`);
  //   // }
  //   if(book.available){
  //     this.rt.navigate(['/useraddrequest'], { state: { book } });
  //   }

  // }
    

  // showCoverImage(book: Book): void {
  //   this.selectedBookCover = book.coverImage;
  // }
    
  // closeModal(): void {
  //   this.selectedBookCover = null;
  // }

  viewBooks: Book[] = [];
  filteredBooks: Book[] = [];
  rentalRequests: BookRentalRequest[] = [];
  selectedBookCover: string | null = null;
  searchText: string = '';

  constructor(
    private bookService: BookService,
    private bookrentalrequestService: BookrentalrequestService,
    private authService: AuthService,
    private userstore: UserStoreService,
    private rt: Router
  ) {}

  ngOnInit(): void {
    this.getAllBooks();
    this.loadRentalRequests();
  }

  getAllBooks(): void {
    this.bookService.getAllBooks().subscribe({
      next: (res) => {
        this.viewBooks = res;
        this.filteredBooks = res;
      },
      error: (err) => console.error('Error fetching books', err)
    });
  }

  // loadRentalRequests(): void {
  //   const userId = this.userstore.authUser.userId;
  //   console.log("userId:",userId);
  //   if (userId) {
  //     this.bookrentalrequestService.getBookRentalRequestsByUserId(userId).subscribe({
  //       next: (res) => this.rentalRequests=res,
  //       error: (err) => console.error('Error fetching user rental requests', err)
  //     });
  //     console.log("rentalRequest:",this.rentalRequests);
  //   } else {
  //     console.error('User ID not found');
  //   }
  // }


  loadRentalRequests(): void {
    const userId =this.userstore.authUser.userId;
    if (userId) {
      this.bookrentalrequestService.getBookRentalRequestsByUserId(userId).subscribe({
        next: (res) => {
          console.log('API Response:', res);
          this.rentalRequests = res;
          console.log('Assigned rentalRequests:', this.rentalRequests);
        },
        error: (err) => console.error('Error fetching user rental requests', err)
      });
    } else {
      console.error('User ID not found');
    }
  }

  searchBooks(): void {
    if (this.searchText === '') {
      this.filteredBooks = this.viewBooks;
    } else {
      const text = this.searchText.toLowerCase();
      this.filteredBooks = this.viewBooks.filter(book =>
        book.title.toLowerCase().includes(text) ||
        book.author.toLowerCase().includes(text) ||
        book.genre.toLowerCase().includes(text)
      );
    }
  }

  rentBook(book: Book): void {
    this.rt.navigate(['/useraddrequest'], { state: { book } });
  }

  isBookRented(bookId: number): boolean {
    const rented = this.rentalRequests.find(req =>
      req.book.bookId === bookId && !req.book.isAvailable
    );
    // console.log("rented:",rented);
    return !!rented;
  }

  showCoverImage(book: Book): void {
    this.selectedBookCover =  'data:image/jpeg;base64,' + book.coverImage;
  }

  closeModal(): void {
    this.selectedBookCover = null;
  }
    

}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Book } from 'src/app/models/book.model';
import { BookService } from 'src/app/services/book.service';

@Component({
  selector: 'app-userviewbooks',
  templateUrl: './userviewbooks.component.html',
  styleUrls: ['./userviewbooks.component.css']
})
export class UserviewbooksComponent implements OnInit {

  viewBooks : Book[] = [];
  filteredBooks : Book[] = [];
  selectedBookCover: string | null = null;
  searchText : string = '';

  constructor(private bookService : BookService , private rt : Router) { }

  ngOnInit(): void {
    this.getAllBooks();
  }

  getAllBooks(){
    this.bookService.getAllBooks().subscribe((response) => {
      this.viewBooks = response;
      this.filteredBooks = response;
    });
  }

  searchBooks(){
    if(this.searchText === ''){
      this.filteredBooks = this.viewBooks;
    }
    else{
      const text = this.searchText.toLowerCase();
      this.filteredBooks = this.viewBooks.filter(book => book.title.toLowerCase().includes(text) || book.author.toLowerCase().includes(text) || book.genre.toLowerCase().includes(text));
    }
  }

  
  rentBook(book: Book): void {
    // if (book.isAvailable) {
    //   book.isAvailable = false;
    //   alert(`You have rented "${book.title}"`);
    // }
    if(book.available){
      this.rt.navigate(['/useraddrequest'], { state: { book } });
    }

  }
    

  showCoverImage(book: Book): void {
    this.selectedBookCover = book.coverImage;
  }
    
  closeModal(): void {
    this.selectedBookCover = null;
  }
    

}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Book } from 'src/app/models/book.model';
import { BookService } from 'src/app/services/book.service';

@Component({
  selector: 'app-adminviewbook',
  templateUrl: './adminviewbook.component.html',
  styleUrls: ['./adminviewbook.component.css']
})
export class AdminviewbookComponent implements OnInit {

  constructor(private bookService:BookService,private rt:Router) { }
 books:Book[]=[];

 searchTitle:any='';
 filteredbooks=[];
 searchGenre:any='';
 selectedCoverImage='';
 showModal:boolean=false;
 
  ngOnInit(): void {
    this.getBooks();
  }

  getBooks(){
    this.bookService.getAllBooks().subscribe((data) => {
      this.books=data;
      this.filteredbooks=this.books;
    })
  }

  

  searchFilter(){
    if(this.searchTitle==''){
      this.getBooks();
    }
    else{
   this.filteredbooks= this.books.filter(a => a.title.includes(this.searchTitle));
  

    }
  }

  dropFilter(){
    if(this.searchGenre==''){
      this.getBooks();
    }
   else{
    this.filteredbooks= this.books.filter(a => a.genre.includes(this.searchGenre));
   }
  }

  // available(id:Book){
  //   id.isAvailable=!id.isAvailable;
  // }


  available(book: Book) {
    console.log("before:",book.available);
    if(book.available){
      book.available=false;
      
    }else{
      book.available=true;
    }
    console.log("new Status:", book.available);
    this.bookService.updateBookAvailability(book.bookId!, book.available).subscribe({
      next: (updatedBook) => {
        book.available = updatedBook.available; // Update UI immediately
        console.log('Book availability updated successfully', updatedBook);
      },
      error: (err) => {
        console.error('Error updating book availability', err);
        alert('Failed to update availability');
      }
    });
  }

  deleteBook(id:number){
    this.bookService.deleteBook(id).subscribe(() => {
      this.getBooks();
      alert("deleted Successfully!")
    })
  }

  edit(bookId:number){
 this.rt.navigate(['/adminBook',bookId]);
  }

  
showCover(book: Book) {
  this.selectedCoverImage = 'data:image/jpeg;base64,' + book.coverImage;
  this.showModal=true;
}
closeModal(){
  this.showModal=false;
}


}

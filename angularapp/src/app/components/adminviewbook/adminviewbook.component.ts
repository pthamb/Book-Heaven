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
    this.filteredbooks= this.books.filter(a => a.genre.includes(this.searchGenre));
  }

  available(id:Book){
    id.isAvailable=!id.isAvailable;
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
}


}

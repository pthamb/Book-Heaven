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
 isAvailable:boolean=true;
 searchTitle:any='';
 filteredbooks=[];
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
   this.filteredbooks= this.books.filter(a => a.title.includes(this.searchTitle))
    }
  }

  available(){
    this.isAvailable=!this.isAvailable;
  }

  deleteBook(id:number){
    this.bookService.deleteBook(id).subscribe(() => {
      this.getBooks();
    })
  }

  edit(id:number){
 this.rt.navigate(['/adminBook',id]);
  }

  showCover(book:Book){
    alert('Cover Image::\n' + book.coverImage);
  }

}

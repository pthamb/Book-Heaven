import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from 'src/app/services/book.service';

@Component({
  selector: 'app-adminbook',
  templateUrl: './adminbook.component.html',
  styleUrls: ['./adminbook.component.css']
})
export class AdminbookComponent implements OnInit {

  constructor(private bookService:BookService,private fb:FormBuilder,private rt:Router,private activated:ActivatedRoute) { 
  this.bookForm=this.fb.group({
    title:['',[Validators.required]],
    author: ['',[Validators.required]],
    genre: ['',[Validators.required]],
    description: ['',[Validators.required]],
    rentalFee:['',[Validators.required]],
    
    coverImage:['',[Validators.required]]
  })
  }

  errorMessage='';
  valid:boolean=false;
  update:boolean=false;

 bookForm:FormGroup

  ngOnInit(): void {
   this.id=Number(this.activated.snapshot.paramMap.get('id'));
   this.bookService.getBookById(this.id).subscribe((data) => {
    this.bookForm.patchValue(data);
    this.update=true;
   })
    
  }
  id:number;

  addBook(){
    if(this.update){
      this.bookService.updateBook(this.id,this.bookForm.value).subscribe(() => {
             this.rt.navigate['/viewBook']
      })
    }
    if(this.bookForm.valid){
    this.bookService.addBook(this.bookForm.value).subscribe(()=>{
   
    })
    this.valid=true;
  }
  else{
    this.errorMessage=" *All Feilds are required";
  }
  }

  goToAdminView(){
    this.rt.navigate['/viewBook']
  }

 

}

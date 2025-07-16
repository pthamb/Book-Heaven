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
    available:true,
    coverImage:['',[Validators.required]]
  })
  }

  errorMessage='';
  valid:boolean=false;
  update:boolean=false;
  updatevalid:boolean=false;
  prevImage;

 bookForm:FormGroup

  ngOnInit(): void {
   this.id=Number(this.activated.snapshot.paramMap.get('bookId'));
   
   this.bookService.getBookById(this.id).subscribe((data) => {
    this.update=true;
    this.bookForm.patchValue(data);
     
   })
   
    
  }
  id:number=null;
  

  addBook(){
    if(this.update){
      this.bookService.updateBook(this.id,this.bookForm.value).subscribe(() => {
             
      })
      this.updatevalid=true;
    }
    if(this.bookForm.valid && !this.update){
    this.bookService.addBook(this.bookForm.value).subscribe(()=>{
   
    })
    this.valid=true;

  }
  else{
    this.errorMessage=" *All Feilds are required";
  }
  }

  goToAdminView(){
    this.rt.navigate(['/adminViewBook'])
  }

  // onImage(event:any){
  //   const file:File=event.target.files[0];

  //   if(file){
  //     const reader = new FileReader();

  //     reader.onload = () => {this.prevImage= reader.result as string;
  //                             this.bookForm.patchValue({
  //                               coverImage:this.prevImage
  //                             });
  //                           };
  //                           reader.readAsDataURL(file);
  //   }
  // }

 

}

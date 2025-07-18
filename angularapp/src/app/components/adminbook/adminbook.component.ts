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
    coverImage:['']
  })
  }

  errorMessage='';
  imageMessage='';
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
  

  // addBook(){
    // if(this.update){
    //   this.bookService.updateBook(this.id,this.bookForm.value).subscribe(() => {
             
    //   })
    //   this.updatevalid=true;
    // }
  //   if(this.bookForm.valid && !this.update){
  //   this.bookService.addBook(this.bookForm.value).subscribe(()=>{
   
  //   })
  //   this.valid=true;

  // }
  // else{
  //   this.errorMessage=" *All Feilds are required";
  // }
  // }

  goToAdminView(){
    this.rt.navigate(['/adminViewBook'])
  }
  coverImageFile: File | null = null;
  

  onImage(event: any) {
    const file: File = event.target.files[0];
    const maxSizeInBytes = 1 * 1024 * 1024; // 1MB
  
    if (file && file.size > maxSizeInBytes) {
      this.imageMessage= "*File size should not exceed 1MB";
      this.coverImageFile = null;
    } else {
      this.imageMessage = '';
      this.coverImageFile = file;
    }
  }
  

addBook() {
  if (this.bookForm.valid) {
    const formData = new FormData();
    formData.append('title', this.bookForm.get('title')?.value);
    formData.append('author', this.bookForm.get('author')?.value);
    formData.append('genre', this.bookForm.get('genre')?.value);
    formData.append('description', this.bookForm.get('description')?.value);
    formData.append('rentalFee', this.bookForm.get('rentalFee')?.value);
    formData.append('available', this.bookForm.get('available')?.value);

    if (this.coverImageFile) {
      formData.append('image', this.coverImageFile);
    }

    // if (this.update) {
    //   this.bookService.updateBookWithImage(this.id, formData).subscribe(() => {
    //     this.updatevalid = true;
    //   });
    // }
    if(this.update){
      this.bookService.updateBook(this.id,this.bookForm.value).subscribe(() => {
             
      })
      this.updatevalid=true;
    }
    
    else{ 
      this.bookService.addBookWithImage(formData).subscribe(() => {
        this.valid = true;
      });
    }
    
  } else {
    this.errorMessage = "*All Fields are required";
  }
}


 

}

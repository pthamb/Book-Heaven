package com.examly.springapp.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Book;
import com.examly.springapp.service.BookService;

@RestController
@CrossOrigin("*")
public class BookController {
  
    @Autowired
    private BookService bookService;

    @PostMapping("/api/books")
    public Book addBook(@RequestBody Book book){
        return bookService.addBook(book);
        
    }

    @GetMapping("/api/books")
    public ResponseEntity<List<Book>> getAllBooks(){
      List<Book> b=bookService.getAllBooks();
        if(b!=null){
            return new ResponseEntity<>(b,HttpStatus.OK);
        }
        else{
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/api/books/{bookId}")
   public ResponseEntity<Book> getBookById(@PathVariable Long bookId){
    Optional<Book> b= bookService.getBookById(bookId);
    Book a= b.get();
    if(a!=null){
        return new ResponseEntity<>(a,HttpStatus.OK);
    }
    else{
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

   }

   @PutMapping("/api/books/{bookId}")
   public ResponseEntity<Book> updateBook(@PathVariable Long bookId,@RequestBody Book book){
    Book b=bookService.updateBook(bookId,book);
     if(b!=null){
            return new ResponseEntity<>(b,HttpStatus.OK);
        }
        else{
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }

   }

   @DeleteMapping("/api/books/{bookId}")
   public Book deleteBook(@PathVariable Long bookId){
    return bookService.deleteBook(bookId);
   }


   @PutMapping("/api/books/{bookId}/status")
   public ResponseEntity<?> updateStatus(@PathVariable long bookId, @RequestBody boolean isAvailable){
    Book b = bookService.updateStatus(bookId, isAvailable);
    if(b!=null){
        return new ResponseEntity<>(b, HttpStatus.OK);
    }else{
        return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
    }
   }



}

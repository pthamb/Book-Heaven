package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.exceptions.BookException;
import com.examly.springapp.exceptions.DuplicateBookException;
import com.examly.springapp.model.Book;
import com.examly.springapp.model.BookRentalRequest;
import com.examly.springapp.repository.BookRentalRequestRepo;
import com.examly.springapp.repository.BookRepo;

@Service
public class BookServiceImpl implements BookService {

    @Autowired
    private BookRepo bRepo;

    @Autowired
    private BookRentalRequestRepo bookRentalService;

    @Override
    public Book addBook(Book book){

        List<Book> books = bRepo.findAll();
        for(Book bo : books){
            if(book.getTitle().equals(bo.getTitle())){
                throw new DuplicateBookException("Book with name already"+book.getTitle()+" already exists!");
            }
        }

        return bRepo.save(book);
        
    }

    @Override
    public Optional<Book> getBookById(Long bookId) throws BookException {

        Optional<Book> b = bRepo.findById(bookId);

        if(b.isPresent()){
            return b;
        }else{
            throw new BookException("Book with ID "+bookId+" does not exists");
        }

       
    }

    @Override
    public List<Book> getAllBooks() {
        return bRepo.findAll();
    }

    @Override
    public Book updateBook(Long bookId, Book updatedBook) {
        Optional<Book> b = bRepo.findById(bookId);
        Book oldBook = null;
        if(b.isPresent()){
            oldBook = b.get();
            oldBook.setTitle(updatedBook.getTitle());
            oldBook.setAuthor(updatedBook.getAuthor());
            oldBook.setGenre(updatedBook.getGenre());
            oldBook.setDescription(updatedBook.getDescription());
            oldBook.setRentalFee(updatedBook.getRentalFee());
            oldBook.setAvailable(updatedBook.isAvailable());
            oldBook.setCoverImage(updatedBook.getCoverImage());

            bRepo.save(oldBook);
        }

        return oldBook;
    }

    @Override
    public Book deleteBook(long bookId) throws DuplicateBookException {
        Book b = bRepo.findById(bookId).get();
        List<BookRentalRequest> rentedBook = bookRentalService.findAll();
        for(BookRentalRequest br: rentedBook){

            if(br.getBook()== b){
                throw new DuplicateBookException("Book has been rented");
            }
        }

        bRepo.deleteById(bookId);

        return b;




    }

    @Override
    public Book updateStatus(Long bookId, boolean isAvailable) {
        Optional<Book> b = bRepo.findById(bookId);
        Book oldBook = null;
        if(b.isPresent()){
            oldBook = b.get();
            oldBook.setAvailable(isAvailable);
            bRepo.save(oldBook);
        }
        return oldBook;
    }

}

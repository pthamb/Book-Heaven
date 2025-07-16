package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.exceptions.DuplicateBookException;
import com.examly.springapp.model.Book;
import com.examly.springapp.model.BookRentalRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.BookRentalRequestRepo;
import com.examly.springapp.repository.BookRepo;
import com.examly.springapp.repository.UserRepo;

@Service
public class BookRentalRequestServiceImpl implements BookRentalRequestService {

    @Autowired 
    private BookRentalRequestRepo bookRentalRequestRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private BookRepo bookRepo;

    @Override
    public List<BookRentalRequest> getAllBookRentalRequests() {
        return bookRentalRequestRepo.findAll();
    }
    

    @Override
    public List<BookRentalRequest> getBookRentalRequestsByUserId(Long userId) {
        User u = userRepo.findById(userId).get();
        return u.getBookRentalRequests();
    }

    @Override
    public Optional<BookRentalRequest> getBookRentalRequestById(Long requestId) {
        return bookRentalRequestRepo.findById(requestId);
    }

    @Override
    public BookRentalRequest addBookRentalRequest(BookRentalRequest request) throws DuplicateBookException {

        if (bookRentalRequestRepo.existsByUserIdAndBookId(request.getUser().getUserId(), request.getBook().getBookId())) {
            throw new DuplicateBookException("Request already exists for the same book by the user.");
        }

        Book book = bookRepo.findById(request.getBook().getBookId()).get();
        
        // book.setAvailable(request.getBook().isAvailable());
        // bookRepo.save(book);
        // request.setBook(book);
        return bookRentalRequestRepo.save(request);

    }

    @Override
    public BookRentalRequest updateBookRentalRequest(Long requestId,String status) {
        // Optional<BookRentalRequest> optional = bookRentalRequestRepo.findById(requestId);
        // if (optional.isPresent()) {
        //     BookRentalRequest request = optional.get();
        //     request.setStatus(status);
        //     return bookRentalRequestRepo.save(request);
        // }
        // return null;

        Optional<BookRentalRequest> optional = bookRentalRequestRepo.findById(requestId);
        BookRentalRequest oldRequest = null;
        if(optional.isPresent()){
            oldRequest = optional.get();
            // oldRequest.setRequestDate(request.getRequestDate());
            // oldRequest.setReturnDate(request.getReturnDate());
            oldRequest.setStatus(status);
            // oldRequest.setComments(request.getComments());

            bookRentalRequestRepo.save(oldRequest);
        }
        return oldRequest;
    }

    @Override
    public boolean deleteBookRentalRequest(Long requestId) {
        Optional<BookRentalRequest> optional = bookRentalRequestRepo.findById(requestId);
        if(optional.isPresent()){
            bookRentalRequestRepo.deleteById(requestId);
            return true;
        }
        else{
            return false;
        }
    }

}

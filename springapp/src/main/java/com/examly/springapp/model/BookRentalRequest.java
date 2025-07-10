package com.examly.springapp.model;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class BookRentalRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    Long rentalId;

    @ManyToOne
    @JoinColumn(name = "userId")
    @JsonBackReference
    private User user;

    @ManyToOne
    @JoinColumn(name = "bookId")  
    @JsonBackReference
    private Book book;

    private LocalDate requesDate;
    private LocalDate returnDate;
    private String status;
    private String comments;
    
    public BookRentalRequest() {
    }

    public BookRentalRequest(Long rentalId, User user, Book book, LocalDate requesDate, LocalDate returnDate,
            String status, String comments) {
        this.rentalId = rentalId;
        this.user = user;
        this.book = book;
        this.requesDate = requesDate;
        this.returnDate = returnDate;
        this.status = status;
        this.comments = comments;
    }

    public Long getRentalId() {
        return rentalId;
    }

    public void setRentalId(Long rentalId) {
        this.rentalId = rentalId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Book getBook() {
        return book;
    }

    public void setBook(Book book) {
        this.book = book;
    }

    public LocalDate getRequesDate() {
        return requesDate;
    }

    public void setRequesDate(LocalDate requesDate) {
        this.requesDate = requesDate;
    }

    public LocalDate getReturnDate() {
        return returnDate;
    }

    public void setReturnDate(LocalDate returnDate) {
        this.returnDate = returnDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }


    


}

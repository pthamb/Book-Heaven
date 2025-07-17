package com.examly.springapp.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToMany;

@Entity
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    // private Long bookId
    private long id;
    private String title;
    private String author;
    private String genre;
    private String description;
    private double rentalFee;
    private boolean isAvailable;   //we need to take available in testing because of boolean

    @Lob
    
@Column(columnDefinition = "LONGTEXT")

    private String coverImage;

    @OneToMany(mappedBy = "book" , cascade = CascadeType.ALL)
    // @JsonManagedReference(value = "book-rental")
    @JsonIgnoreProperties("book")
    private List<BookRentalRequest> bookRentalRequest;

    public Book() {
    }

    public Book(long bookId, String title, String author, String genre, String description, double rentalFee,
            boolean isAvailable, String coverImage, List<BookRentalRequest> bookRentalRequest) {
        this.id = bookId;
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.description = description;
        this.rentalFee = rentalFee;
        this.isAvailable = isAvailable;
        this.coverImage = coverImage;
        this.bookRentalRequest = bookRentalRequest;
    }

    public long getBookId() {
        return id;
    }

    public void setBookId(long bookId) {
        this.id = bookId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getRentalFee() {
        return rentalFee;
    }

    public void setRentalFee(double rentalFee) {
        this.rentalFee = rentalFee;
    }

    public boolean isAvailable() {
        return isAvailable;
    }

    public void setAvailable(boolean isAvailable) {
        this.isAvailable = isAvailable;
    }

    public String getCoverImage() {
        return coverImage;
    }

    public void setCoverImage(String coverImage) {
        this.coverImage = coverImage;
    }

    public List<BookRentalRequest> getBookRentalRequest() {
        return bookRentalRequest;
    }

    public void setBookRentalRequest(List<BookRentalRequest> bookRentalRequest) {
        this.bookRentalRequest = bookRentalRequest;
    }
}

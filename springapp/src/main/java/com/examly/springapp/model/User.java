package com.examly.springapp.model;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.annotation.Generated;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class User {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long  id;
    // private Long userId;
    @Column(unique = true)
    private String email;
    private String password;
    private String username;
    private String mobileNumber;
    private String userRole;
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    // @JsonManagedReference(value = "user-rental")
    @JsonIgnoreProperties("user")
    private List<BookRentalRequest> bookRentalRequests = new ArrayList<>();

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    // @JsonManagedReference(value = "user-feedback")
    @JsonIgnoreProperties("user")
    private List<Feedback> feedback = new ArrayList<>();

    public User() {
    }
    
    public User(Long userId, String email, String password, String username, String mobileNumber, String userRole, List<Feedback> feedback) {
        this.id = userId;
        this.email = email;
        this.password = password;
        this.username = username;
        this.mobileNumber = mobileNumber;
        this.userRole = userRole;
        this.feedback = feedback;
    }

    public User(List<BookRentalRequest> bookRentalRequests) {
        this.bookRentalRequests = bookRentalRequests;
    }



    public List<Feedback> getFeedback() {
        return feedback;
    }

    public void setFeedback(List<Feedback> feedback) {
        this.feedback = feedback;
    }

    public Long getUserId() {
        return id;
    }

   

    public void setUserId(Long userId) {
        this.id = userId;
    }

    public List<BookRentalRequest> getBookRentalRequests() {
        return bookRentalRequests;
    }

    public void setBookRentalRequests(List<BookRentalRequest> bookRentalRequests) {
        this.bookRentalRequests = bookRentalRequests;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public String getUserRole() {
        return userRole;
    }

    public void setUserRole(String userRole) {
        this.userRole = userRole;
    }
    
}


package com.examly.springapp.controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.exceptions.DuplicateBookException;
import com.examly.springapp.model.BookRentalRequest;
import com.examly.springapp.service.BookRentalRequestService;

@RestController
@CrossOrigin("*")
public class BookRentalRequestController {

    @Autowired
    private BookRentalRequestService bookrentalservice;

    @GetMapping("/api/bookrentalrequest")
    public ResponseEntity<?> getAllRequests(){
        List<BookRentalRequest> list = bookrentalservice.getAllBookRentalRequests();
        if(!list.isEmpty()){
            return ResponseEntity.status(200).body(list);
        }
        return ResponseEntity.status(400).body("Failed");
    } 


    @PostMapping("/api/bookrentalrequest")
    public ResponseEntity<?> addRentalRequest(@RequestBody BookRentalRequest request){
       
            BookRentalRequest bookRequest = bookrentalservice.addBookRentalRequest(request);
            if(bookRequest!=null){
                return ResponseEntity.status(201).body(bookRequest);
            }
        return ResponseEntity.status(400).body("Failed");
    }

    @GetMapping("/api/bookrentalrequest/user/{userId}")
    public ResponseEntity<?> viewRequestsbyUserId(@PathVariable long userId){
        List<BookRentalRequest> list = bookrentalservice.getBookRentalRequestsByUserId(userId);
        if(!list.isEmpty()){
            return ResponseEntity.status(200).body(list);
        }
        return ResponseEntity.status(404).body("There is nothing added here yet");
    }

    @GetMapping("/api/bookrentalrequest/{id}")
    public ResponseEntity<?> viewRequestbyRequestId(@PathVariable long id){
        Optional<BookRentalRequest> rentalRequest = bookrentalservice.getBookRentalRequestById(id);
        BookRentalRequest br = rentalRequest.get();
        if(br!=null){
            return ResponseEntity.status(200).body(rentalRequest);
        }
        return ResponseEntity.status(404).body("Failed");
    }

    // @PutMapping("/api/bookrentalrequest/{id}")
    // public ResponseEntity<?> updateRentalRequest(@PathVariable long id, 
    // @RequestBody Map<String, String> body) {

    // String status = body.get("status");
    // BookRentalRequest updatedRequest = bookrentalservice.updateBookRentalRequest(id, status);

    // if (updatedRequest != null) {
    //     return ResponseEntity.ok(updatedRequest);
    // } else {
    //     return ResponseEntity.notFound().build();
    // }
       
    // }


    @PutMapping("/api/bookrentalrequest/{id}")
    public ResponseEntity<?> updateRentalRequest(@PathVariable long id, @RequestBody String status){
        BookRentalRequest rentalRequest = bookrentalservice.updateBookRentalRequest(id, status);
        if(rentalRequest!=null){
            return ResponseEntity.status(200).body(rentalRequest);
        }
        return ResponseEntity.status(404).body("Error");
    }

    @DeleteMapping("/api/bookrentalrequest/{id}")
    public ResponseEntity<?> deleteRequest(@PathVariable long id){
        boolean f = bookrentalservice.deleteBookRentalRequest(id);
        if(f){
            return ResponseEntity.status(200).body("Request with ID: "+id+" deleted successfully.");
        }
        return ResponseEntity.status(404).body("Error");
    }

}

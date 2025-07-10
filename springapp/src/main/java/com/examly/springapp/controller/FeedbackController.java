package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Book;
import com.examly.springapp.model.Feedback;
import com.examly.springapp.service.FeedbackService;

// @RestController
public class FeedbackController {
//    @Autowired
//    private FeedbackService feedbackService;

//    @PostMapping("/api/feedback")
//    public ResponseEntity<Feedback> addFeedback(@RequestBody Feedback feedback){
//     Feedback f=feedbackService.createFeedback(feedback);
//      if(f!=null){
//             return new ResponseEntity<>(f,HttpStatus.CREATED);
//         }
//         else{
//             return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
//         }
//     }


//      @GetMapping("/api/feedback")
//     public ResponseEntity<List<Feedback>> getAllFeedbacks(){
//       List<Feedback> f=feedbackService.getAllFeedbacks();
//         if(f!=null){
//             return new ResponseEntity<>(f,HttpStatus.OK);
//         }
//         else{
//             return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
//         }
//     }

//     @GetMapping("/api/feedback/{id}")
//    public Feedback getFeedbackById(@PathVariable Long id){
//     return feedbackService.getBookById(id);
//    }

//    @PutMapping("/api/feedback/user/{userId}")
//    public List<Feedback> updateFeedback(@PathVariable Long userId,@RequestBody Feedback feedback){
//      return feedbackService.getFeedbacksByUserId(userId,feedback);
     

//    }

//    @DeleteMapping("/api/feedback/{id}")
//    public Feedback deleteFeedback(@PathVariable Long id){
//     return feedbackService.deleteFeedback(id);
//    }
    

}


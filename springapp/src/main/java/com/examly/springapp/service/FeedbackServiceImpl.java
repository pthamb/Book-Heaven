package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.FeedbackRepo;
import com.examly.springapp.repository.UserRepo;

@Service
public class FeedbackServiceImpl implements FeedbackService {

    @Autowired
    private FeedbackRepo feedbackRepo;

    @Autowired
    private UserRepo userRepo;

    @Override
    public Feedback createFeedback(Feedback feedback){
        return feedbackRepo.save(feedback);
    }

    @Override
    public Feedback getFeedbackById(Long id) {
        return feedbackRepo.findById(id).get();
    }

    @Override
    public List<Feedback> getAllFeedbacks() {
        return feedbackRepo.findAll();
    }

    @Override
    public boolean deleteFeedback(Long id) {
        Optional<Feedback> optional = feedbackRepo.findById(id);
        if(optional.isPresent()){
            feedbackRepo.deleteById(id);
            return true;
        }
        else{
            return false;
        }
    }

    @Override
    public List<Feedback> getFeedbacksByUserId(Long userId) {
        User u = userRepo.findById(userId).get();
        return u.getFeedback();
        // return userRepo.findAll();
        // return null;
    }

}


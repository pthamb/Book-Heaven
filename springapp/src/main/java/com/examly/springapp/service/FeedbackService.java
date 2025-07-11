package com.examly.springapp.service;

import java.util.List;

import com.examly.springapp.model.Feedback;

public interface FeedbackService {
    public abstract Feedback createFeedback(Feedback feedback);
    public abstract Feedback getFeedbackById(Long id);
    public abstract List<Feedback> getAllFeedbacks();
    public abstract boolean deleteFeedback(Long id);
    public abstract List<Feedback> getFeedbacksByUserId(Long userId);
}

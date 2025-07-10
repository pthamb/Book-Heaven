package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import com.examly.springapp.model.BookRentalRequest;

public interface BookRentalRequestService {
    public abstract List<BookRentalRequest> getAllBookRentalRequests();
    public abstract List<BookRentalRequest> getBookRentalRequestsByUserId(Long userId);
    public abstract Optional<BookRentalRequest>  getBookRentalRequestById(Long requestId);
    public abstract BookRentalRequest addBookRentalRequest(BookRentalRequest request);
    public abstract BookRentalRequest updateBookRentalRequest(Long requestId, BookRentalRequest request);
    public abstract boolean  deleteBookRentalRequest(Long requestId);
}

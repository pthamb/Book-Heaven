package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import com.examly.springapp.exceptions.BookException;
import com.examly.springapp.exceptions.DuplicateBookException;
import com.examly.springapp.model.Book;

public interface BookService {

    public abstract Book addBook(Book book);
    public abstract Optional<Book> getBookById(Long bookId) throws BookException;
    public abstract List<Book> getAllBooks();
    public abstract Book updateBook(Long bookId, Book updatedBook);
    public abstract Book updateStatus(Long bookId, boolean isAvailable);
    public abstract Book deleteBook(long bookId) throws DuplicateBookException;
}

package com.examly.springapp.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(BookDeletionException.class)
    public ResponseEntity<String> handleBookDeletionException(BookDeletionException be){
        return new ResponseEntity<>(be.getMessage(), HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(BookException.class)
    public ResponseEntity<String> handleBookException(BookException bo){
        return new ResponseEntity<>(bo.getMessage(), HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(DuplicateBookException.class)
    public ResponseEntity<String> handleDuplicate(DuplicateBookException db){
        return new ResponseEntity<>(db.getMessage(), HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(UsernameNotFoundException.class)
    public ResponseEntity<String> handleUsernameNotFoundException(UsernameNotFoundException ue){
        return new ResponseEntity<>(ue.getMessage(),HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(UnauthorizeException.class)
    public ResponseEntity<String> handleUnauthorizeException(UnauthorizeException ua){
        return new ResponseEntity<>(ua.getMessage(),HttpStatus.UNAUTHORIZED);
    }

}

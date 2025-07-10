package com.examly.springapp.exceptions;

public class DuplicateBookException extends RuntimeException{

    public DuplicateBookException(String msg){
        super(msg);
    }
}

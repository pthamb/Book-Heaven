package com.examly.springapp.exceptions;

public class DuplicateBookException extends Exception{
    public DuplicateBookException(String message){
        super(message);
    }
}

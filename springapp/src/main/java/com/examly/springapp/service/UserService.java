package com.examly.springapp.service;

import com.examly.springapp.model.User;

public interface UserService {

    User createUser(User user) throws Exception;
    String loginUser(User user) throws Exception;
}

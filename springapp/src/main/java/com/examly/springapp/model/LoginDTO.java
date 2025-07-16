package com.examly.springapp.model;

public class LoginDTO {

    private long userId;
    private String email;
    // private String password;
    private String userRole;
    private String token;
    private String username;

    public LoginDTO() {
    }

    public LoginDTO(long userId, String token,String email, String userRole, String username) {
        this.userId = userId;
        this.token=token;
        this.email = email;
        this.userRole = userRole;
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getUserRole() {
        return userRole;
    }

    public void setUserRole(String userRole) {
        this.userRole = userRole;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public long getUserId() {
        return userId;
    }

    public void setUserId(long userId) {
        this.userId = userId;
    }
    

    
    

    
    

}

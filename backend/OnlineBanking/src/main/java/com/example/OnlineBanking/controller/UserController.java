package com.example.OnlineBanking.controller;

import com.example.OnlineBanking.model.User;
import com.example.OnlineBanking.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/signup")
    public String signup(@RequestBody User user) {
        return userService.signup(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody User loginRequest) {
        boolean isValid = userService.login(loginRequest.getUsername(), loginRequest.getPassword());
        return isValid ? "Login successful" : "Invalid credentials";
    }
}
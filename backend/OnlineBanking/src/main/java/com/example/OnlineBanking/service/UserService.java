package com.example.OnlineBanking.service;

import com.example.OnlineBanking.model.User;
import com.example.OnlineBanking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public String signup(User user) {
        if (userRepository.existsByUsername(user.getUsername())) {
            return "Username already taken";
        }
        if (userRepository.existsByEmail(user.getEmail())) {
            return "Email already registered";
        }

        userRepository.save(user);
        return "Signup successful";
    }

    public boolean login(String username, String password) {
        Optional<User> userOptional = userRepository.findByUsername(username);

        return userOptional.map(user -> user.getPassword().equals(password)).orElse(false);
    }
}

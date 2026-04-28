package com.Ashray.Smart_Tourism.Service;

import com.Ashray.Smart_Tourism.Model.UserData;
import com.Ashray.Smart_Tourism.Repository.UserRepository;
import com.Ashray.Smart_Tourism.Security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.User;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtils jwtUtils;

    public String register(UserData userData) {
       this.userRepository.save(userData);
        return "User registered successfully";
    }

    public String login(String email, String password) {
        UserData user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }

        return jwtUtils.generateToken(email);
    }
}

package com.Ashray.Smart_Tourism.Controller;

import com.Ashray.Smart_Tourism.DTO.LoginRequest;
import com.Ashray.Smart_Tourism.Model.UserData;
import com.Ashray.Smart_Tourism.Model.UserData;
import com.Ashray.Smart_Tourism.Service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public String register(@RequestBody UserData userData) {
        return authService.register(userData);
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest loginRequest) {
       return  authService.login(loginRequest.getEmail(), loginRequest.getPassword());
    }
}
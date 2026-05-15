package com.example.AI_Study_Notes_Assistant.controller;

import com.example.AI_Study_Notes_Assistant.model.User;
import com.example.AI_Study_Notes_Assistant.repository.UserRepository;
import com.example.AI_Study_Notes_Assistant.service.UserService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:5173/",allowCredentials = "true")
public class UserController {

    @Autowired
    private UserService us;

    @Autowired
    private UserRepository ur;

    @Autowired
    private HttpSession session;

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @RequestBody User user){

        String result = us.register(user);

        if(result.equals("EXISTS")){

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body("User Already Exists");
        }

        return ResponseEntity
                .ok("Successfully Registered");
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(
            @RequestBody User user) {

        User u = ur.findByEmail(user.getEmail());

        if(u == null){
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("User Not Found");
        }

        if(!u.getPassword().equals(user.getPassword())){

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid Password");
        }

        session.setAttribute("loggedInUser", u.getId());
        session.setAttribute("loggedInEmail", u.getEmail());
        return ResponseEntity.ok("Login Successful");
    }

    @PutMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword( @RequestBody User u) {
        User existUser = ur.findByEmail(u.getEmail());
        if (existUser != null) {
            existUser.setPassword(u.getPassword());
            ur.save(existUser);
            return ResponseEntity.ok("Password Updated Successfully");
        }
        return ResponseEntity.badRequest().body("Invalid Email");
    }

}

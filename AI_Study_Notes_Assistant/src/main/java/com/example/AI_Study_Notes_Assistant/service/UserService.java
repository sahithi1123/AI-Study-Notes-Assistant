package com.example.AI_Study_Notes_Assistant.service;

import com.example.AI_Study_Notes_Assistant.model.User;
import com.example.AI_Study_Notes_Assistant.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository ur;

    public String register(User user){

        User existUser =
                ur.findByEmail(user.getEmail());

        if(existUser != null){

            return "EXISTS";
        }

        ur.save(user);

        return "SUCCESS";
    }

//    public String login(User user) {
//        User existUser = ur.findByEmail(user.getEmail());
//        if (existUser == null) {
//            return "User Not Found";
//        }
//        if (!existUser.getPassword().equals(user.getPassword())) {
//            return "Incorrect Password";
//        }
//        session.setAttribute("loggedInUser", existUser.getId());
//        session.setAttribute("loggedInEmail", existUser.getEmail());
//        return "Login Success";
//    }


}

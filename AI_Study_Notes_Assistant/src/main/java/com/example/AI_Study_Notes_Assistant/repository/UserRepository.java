package com.example.AI_Study_Notes_Assistant.repository;

import com.example.AI_Study_Notes_Assistant.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User,Long> {
    User findByEmail(String email);
}

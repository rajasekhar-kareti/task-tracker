package com.example.repository;

import com.example.model.UserActivity;
import com.example.model.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.time.LocalDateTime;

public interface UserActivityRepository
        extends JpaRepository<UserActivity, Long> {

    List<UserActivity> findByLogoutTimeIsNull();

    List<UserActivity> findByUser(User user);

    long countByLogoutTimeIsNull();

    long countByLoginTimeBetween(
            LocalDateTime start,
            LocalDateTime end
    );
}
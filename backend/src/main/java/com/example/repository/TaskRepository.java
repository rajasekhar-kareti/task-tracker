package com.example.repository;

import com.example.model.Task;
import com.example.model.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Integer> {

    List<Task> findByUser(User user);

    long countByCompletedTrue();

    long countByCompletedFalse();

    long countByCancelledTrue();
}
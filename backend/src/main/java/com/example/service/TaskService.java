package com.example.service;

import com.example.model.Task;
import com.example.repository.TaskRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // =========================
    // Get All Tasks
    // =========================

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }


    // =========================
    // Create Task
    // =========================

    public Task createTask(Task task) {

        task.setId(null);

        task.setCompleted(false);

        task.setCancelled(false);

        task.setCreatedAt(LocalDateTime.now());

        return taskRepository.save(task);
    }


    // =========================
    // Complete / Uncomplete Task
    // =========================

    public Task updateTask(Integer id) {

        Task task = taskRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Task not found with id: " + id
                        )
                );

        boolean newStatus = !task.isCompleted();

        task.setCompleted(newStatus);

        if (newStatus) {

            task.setCompletedAt(
                    LocalDateTime.now()
            );

        } else {

            task.setCompletedAt(null);
        }

        return taskRepository.save(task);
    }


    // =========================
    // Delete Task
    // =========================

    public void deleteTask(Integer id) {

        if (!taskRepository.existsById(id)) {

            throw new RuntimeException(
                    "Task not found with id: " + id
            );
        }

        taskRepository.deleteById(id);
    }
}
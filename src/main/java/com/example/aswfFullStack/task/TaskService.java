package com.example.aswfFullStack.task;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@AllArgsConstructor
@Service
public class TaskService {

    private TaskRepository taskRepository;
}

package com.example.aswfFullStack.task;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@AllArgsConstructor
@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public List<TaskDTO> getAllTasks() {
        return taskRepository.findAll().stream()
                .map(task -> TaskDTO.builder()
                        .id(task.getId())
                        .name(task.getName())
                        .description(task.getDescription())
                        .status(task.getStatus())
                        .build())
                .toList();
    }

    public void createTask(TaskDTO taskDTO) {
        taskRepository.save(
                Task.builder()
                        .name(taskDTO.name())
                        .description(taskDTO.description())
                        .status(taskDTO.status())
                .build()
        );
    }
}

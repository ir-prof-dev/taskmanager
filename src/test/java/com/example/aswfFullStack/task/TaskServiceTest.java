package com.example.aswfFullStack.task;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@ExtendWith(MockitoExtension.class)
class TaskServiceTest {

    @InjectMocks
    private TaskService taskService;

    @Mock
    private TaskRepository taskRepository;

    @Captor
    ArgumentCaptor<Task> taskCaptor;

    @Test
    void getAllTasks() {
        List<TaskDTO> expectedTaskDTOList = List.of(
                TaskDTO.builder().id(1L).name("Task1").description("Task1").status("Complete").build(),
                TaskDTO.builder().id(2L).name("Task2").description("Task2").status("Incomplete").build()
        );

        Mockito.when(taskRepository.findAll()).thenReturn(List.of(
                Task.builder()
                        .id(expectedTaskDTOList.getFirst().id())
                        .name(expectedTaskDTOList.getFirst().name())
                        .description(expectedTaskDTOList.getFirst().description())
                        .status(expectedTaskDTOList.getFirst().status())
                        .build(),
                Task.builder()
                        .id(expectedTaskDTOList.getLast().id())
                        .name(expectedTaskDTOList.getLast().name())
                        .description(expectedTaskDTOList.getLast().description())
                        .status(expectedTaskDTOList.getLast().status())
                        .build()
        ));

        List<TaskDTO> actualTaskDTOList = taskService.getAllTasks();

        assertThat(actualTaskDTOList).hasSize(2);
        assertThat(actualTaskDTOList.getFirst()).isEqualTo(expectedTaskDTOList.getFirst());
        assertThat(actualTaskDTOList.getLast()).isEqualTo(expectedTaskDTOList.getLast());
    }

    @Test
    void createTask() {
        taskService.createTask(TaskDTO.builder().id(1L).name("T1").description("T1 Des").status("Complete").build());

        Mockito.verify(taskRepository).save(taskCaptor.capture());
        Task capturedTask = taskCaptor.getValue();

        assertThat(capturedTask.getName()).isEqualTo("T1");
        assertThat(capturedTask.getDescription()).isEqualTo("T1 Des");
        assertThat(capturedTask.getStatus()).isEqualTo("Complete");
    }



}
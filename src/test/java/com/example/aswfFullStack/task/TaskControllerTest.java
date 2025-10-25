package com.example.aswfFullStack.task;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class TaskControllerTest {
    @Autowired
    MockMvc mockMvc;
    @Autowired
    ObjectMapper objectMapper;
    @MockitoBean
    TaskService taskService;

    @Test
    void getAllTasks() throws Exception {
        List<TaskDTO> expectedTasks = List.of(new TaskDTO(1L, "Task1", "Task1 description", "Complete"), new TaskDTO(2L, "Task2", "Task2 description", "Incomplete"));
        when(taskService.getAllTasks()).thenReturn(expectedTasks);
        mockMvc.perform(get("/api/tasks").contentType(MediaType.APPLICATION_JSON)).andExpect(status().isOk()).andExpect(content().json(objectMapper.writeValueAsString(expectedTasks)));
    }

    @Test
    void createTask() throws Exception {
        TaskDTO taskDTO = TaskDTO.builder().id(1L).name("T1").description("T1 Des").status("Complete").build();
        mockMvc.perform(post("/api/tasks").contentType(MediaType.APPLICATION_JSON).content(objectMapper.writeValueAsString(taskDTO))).andExpect(status().isCreated());
        verify(taskService).createTask(any());
    }

    @Test
    void updateTask() throws Exception {
        TaskDTO mockTaskDTO = TaskDTO.builder().id(1L).name("T1").description("T1 Des").status("Complete").build();
        mockMvc.perform(post("/api/tasks/1").contentType(MediaType.APPLICATION_JSON).content(objectMapper.writeValueAsString(mockTaskDTO))).andExpect(status().is2xxSuccessful());
        verify(taskService).updateTask(mockTaskDTO);
    }

    @Test
    void deleteTask() throws Exception {
        mockMvc.perform(delete("/api/tasks/1")).andExpect(status().is2xxSuccessful());
        verify(taskService).deleteTask(1L);
    }
}
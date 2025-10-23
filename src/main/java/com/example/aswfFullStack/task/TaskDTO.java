package com.example.aswfFullStack.task;

import lombok.Builder;

@Builder
public record TaskDTO(
        Long id,
        String name,
        String description,
        String status
) {
}

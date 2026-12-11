package com.biblioteca.biblioteca.dto.response;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class ErrorResponseDTO {
    private int status;
    private String mensaje;
    private LocalDateTime fecha;
}
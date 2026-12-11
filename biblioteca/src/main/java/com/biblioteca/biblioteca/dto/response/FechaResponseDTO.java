package com.biblioteca.biblioteca.dto.response;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class FechaResponseDTO {
	private LocalDate fecha;
}
package com.biblioteca.biblioteca.dto.request;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PrestamoRequestDTO {

	@NotNull(message = "El CI del usuario es obligatorio")
	private Integer ci;

	@NotNull(message = "El tipo de préstamo es obligatorio")
	private Integer tipopres;

	@NotNull(message = "La fecha de inicio es obligatoria")
	private LocalDate fini;

	@NotNull(message = "La fecha de fin es obligatoria")
	private LocalDate ffin;

	private String login;

	@NotNull(message = "Debe incluir al menos un ejemplar")
	private List<Integer> codinvs;
}
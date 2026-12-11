package com.biblioteca.biblioteca.dto.request;

import java.util.List;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class DevolucionRequestDTO {

	@NotNull(message = "El código de préstamo es obligatorio")
	private Integer codp;

	private String login;

	@NotEmpty(message = "Debe seleccionar al menos un ejemplar para devolver")
	private List<Integer> codinvs;
}
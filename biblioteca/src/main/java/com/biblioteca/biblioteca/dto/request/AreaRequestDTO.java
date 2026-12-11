package com.biblioteca.biblioteca.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AreaRequestDTO {

	@NotBlank(message = "El nombre del área es obligatorio.")
	private String nombre;

	private String observacion;
}
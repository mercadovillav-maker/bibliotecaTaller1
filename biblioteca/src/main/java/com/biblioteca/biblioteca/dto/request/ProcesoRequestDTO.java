package com.biblioteca.biblioteca.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProcesoRequestDTO {

	@NotBlank(message = "El nombre del proceso es obligatorio.")
	private String nombre;

	@NotBlank(message = "El enlace del proceso es obligatorio.")
	private String enlace;
}
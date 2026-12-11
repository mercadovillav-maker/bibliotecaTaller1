package com.biblioteca.biblioteca.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EditorialRequestDTO {

	@NotBlank(message = "El nombre de la editorial es obligatorio.")
	private String nombre;
}
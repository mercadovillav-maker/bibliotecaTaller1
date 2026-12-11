package com.biblioteca.biblioteca.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MenuRequestDTO {

	@NotBlank(message = "El nombre del menú es obligatorio.")
	private String nombre;
}
package com.biblioteca.biblioteca.dto.request;

import java.util.List;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PersonaConTelefonosRequestDTO {

	@NotBlank(message = "El nombre es obligatorio.")
	private String nombre;

	private String ap;
	private String am;

	@NotBlank(message = "El género es obligatorio.")
	private String genero;

	@NotBlank(message = "El tipo de persona es obligatorio.")
	private String tipoper;

	private String foto;

	private Integer ci;

	private List<String> telefonos;
}
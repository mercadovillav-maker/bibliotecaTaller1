package com.biblioteca.biblioteca.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TipoRequestDTO {

	@NotBlank(message = "El nombre del tipo es obligatorio.")
	private String nombre;

	@NotNull(message = "El campo sw es obligatorio.")
	private Integer sw;
}
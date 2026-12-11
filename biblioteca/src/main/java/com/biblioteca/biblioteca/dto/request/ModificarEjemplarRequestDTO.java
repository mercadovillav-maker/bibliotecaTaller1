package com.biblioteca.biblioteca.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class ModificarEjemplarRequestDTO {

	@NotNull(message = "El nuevo número de inventario es obligatorio.")
	@Positive(message = "El número de inventario debe ser mayor a cero.")
	private Integer codinvNuevo;
}
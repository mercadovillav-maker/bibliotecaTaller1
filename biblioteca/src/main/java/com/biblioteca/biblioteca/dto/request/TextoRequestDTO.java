package com.biblioteca.biblioteca.dto.request;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TextoRequestDTO {

	@NotBlank(message = "El título del texto es obligatorio.")
	private String titulo;

	private String resumen;

	private String isbn;

	private Integer edicion;

	private LocalDate fechapub;

	@NotNull(message = "El área es obligatoria.")
	private Integer coda;

	@NotNull(message = "La editorial es obligatoria.")
	private Integer code;
	private Integer codtipo;

	private List<Integer> autores;
}
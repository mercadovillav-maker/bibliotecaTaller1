package com.biblioteca.biblioteca.dto.response;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TextoResponseDTO {

	private Integer codt;
	private String titulo;
	private String resumen;
	private String isbn;
	private Integer edicion;
	private LocalDate fechapub;
	private Integer coda;
	private Integer code;
	private Integer estado;

	// Datos del tipo (tablas TIPOS y TIPOTEX)
	private Integer codtipo;
	private String tipoNombre;
	private String docum;
}
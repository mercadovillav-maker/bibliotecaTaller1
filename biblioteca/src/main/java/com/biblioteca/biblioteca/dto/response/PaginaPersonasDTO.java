package com.biblioteca.biblioteca.dto.response;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Builder
public class PaginaPersonasDTO {
	private List<PersonaResponseDTO> contenido;
	private int paginaActual;
	private int totalPaginas;
	private long totalElementos;
}
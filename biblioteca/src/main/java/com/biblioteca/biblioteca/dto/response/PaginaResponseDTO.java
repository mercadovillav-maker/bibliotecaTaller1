package com.biblioteca.biblioteca.dto.response;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class PaginaResponseDTO<T> {
	private List<T> contenido;
	private int paginaActual;
	private int totalPaginas;
	private long totalElementos;
}
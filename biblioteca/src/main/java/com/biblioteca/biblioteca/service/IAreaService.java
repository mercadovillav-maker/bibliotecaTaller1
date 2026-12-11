package com.biblioteca.biblioteca.service;

import com.biblioteca.biblioteca.dto.request.AreaRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.model.AreaE;

public interface IAreaService {

	PaginaResponseDTO<AreaE> listar(String filtro, Integer estado, int pagina);

	AreaE obtener(Integer coda);

	AreaE crear(AreaRequestDTO request);

	AreaE modificar(Integer coda, AreaRequestDTO request);

	void darDeBaja(Integer coda);

	void habilitar(Integer coda);
}

package com.biblioteca.biblioteca.service;

import com.biblioteca.biblioteca.dto.request.TipoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.model.TipoE;

public interface ITipoService {

	PaginaResponseDTO<TipoE> listar(String filtro, Integer estado, int pagina);

	TipoE obtener(Integer codtipo);

	TipoE crear(TipoRequestDTO request);

	TipoE modificar(Integer codtipo, TipoRequestDTO request);

	void darDeBaja(Integer codtipo);

	void habilitar(Integer codtipo);
}
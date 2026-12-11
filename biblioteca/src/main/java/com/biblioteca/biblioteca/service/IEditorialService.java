package com.biblioteca.biblioteca.service;

import com.biblioteca.biblioteca.dto.request.EditorialRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.model.EditorialE;

public interface IEditorialService {

	PaginaResponseDTO<EditorialE> listar(String filtro, Integer estado, int pagina);

	EditorialE obtener(Integer code);

	EditorialE crear(EditorialRequestDTO request);

	EditorialE modificar(Integer code, EditorialRequestDTO request);

	void darDeBaja(Integer code);

	void habilitar(Integer code);
}
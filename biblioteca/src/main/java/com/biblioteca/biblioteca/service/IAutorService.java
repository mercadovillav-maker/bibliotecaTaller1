package com.biblioteca.biblioteca.service;

import com.biblioteca.biblioteca.dto.request.AutorRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.model.AutorE;

public interface IAutorService {

	PaginaResponseDTO<AutorE> listar(String filtro, Integer estado, int pagina);

	AutorE obtener(Integer coda);

	AutorE crear(AutorRequestDTO request);

	AutorE modificar(Integer coda, AutorRequestDTO request);

	void darDeBaja(Integer coda);

	void habilitar(Integer coda);
}
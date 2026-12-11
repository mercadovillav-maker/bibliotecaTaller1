package com.biblioteca.biblioteca.service;

import com.biblioteca.biblioteca.dto.request.EjemplarRequestDTO;
import com.biblioteca.biblioteca.dto.response.EjemplarResponseDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;

public interface IEjemplarService {

	PaginaResponseDTO<EjemplarResponseDTO> listar(Integer codt, Integer estado, int pagina);

	EjemplarResponseDTO obtener(Integer codinv);

	EjemplarResponseDTO crear(EjemplarRequestDTO dto);

	EjemplarResponseDTO darDeBaja(Integer codinv, String perAnula);

	EjemplarResponseDTO habilitar(Integer codinv);
}
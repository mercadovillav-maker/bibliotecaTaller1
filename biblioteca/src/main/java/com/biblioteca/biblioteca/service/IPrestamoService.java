package com.biblioteca.biblioteca.service;

import java.util.List;

import com.biblioteca.biblioteca.dto.request.PrestamoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.dto.response.PrestamoResponseDTO;

public interface IPrestamoService {

	PaginaResponseDTO<PrestamoResponseDTO> listar(Integer ci, Integer estado, int pagina);

	PrestamoResponseDTO obtener(Integer codp);

	PrestamoResponseDTO crear(PrestamoRequestDTO dto);

	PrestamoResponseDTO anular(Integer codp);

	// Préstamos del usuario logueado (app móvil)
	List<PrestamoResponseDTO> misPrestamos(String login);
}
package com.biblioteca.biblioteca.service;

import java.time.LocalDate;

import com.biblioteca.biblioteca.dto.request.DevolucionRequestDTO;
import com.biblioteca.biblioteca.dto.response.DevolucionResponseDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;

public interface IDevolucionService {

	PaginaResponseDTO<DevolucionResponseDTO> listar(LocalDate fechaIni, LocalDate fechaFin, String estudiante,
			Integer estado, int pagina);

	DevolucionResponseDTO obtener(Integer codd);

	DevolucionResponseDTO registrar(DevolucionRequestDTO dto);

	DevolucionResponseDTO anular(Integer codd);
}
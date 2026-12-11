package com.biblioteca.biblioteca.service;

import java.util.List;

import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;

import com.biblioteca.biblioteca.dto.request.TextoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.dto.response.TextoResponseDTO;
import com.biblioteca.biblioteca.model.AutorE;

public interface ITextoService {

	PaginaResponseDTO<TextoResponseDTO> listar(String filtro, Integer estado, Integer coda, Integer code,
			Integer codtipo, int pagina);

	TextoResponseDTO obtener(Integer codt);

	TextoResponseDTO crear(TextoRequestDTO request);

	TextoResponseDTO modificar(Integer codt, TextoRequestDTO request);

	void darDeBaja(Integer codt);

	void habilitar(Integer codt);

	List<AutorE> listarAutores(Integer codt);

	void subirDocumento(Integer codt, MultipartFile archivo);

	Resource obtenerDocumento(Integer codt);
}
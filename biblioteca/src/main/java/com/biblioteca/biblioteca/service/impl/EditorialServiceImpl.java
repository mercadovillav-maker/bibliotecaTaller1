package com.biblioteca.biblioteca.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.biblioteca.biblioteca.dto.request.EditorialRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.EditorialE;
import com.biblioteca.biblioteca.repository.EditorialRepo;
import com.biblioteca.biblioteca.service.IEditorialService;

@Service
public class EditorialServiceImpl implements IEditorialService {

	private static final int TAMANIO_PAGINA = 10;

	@Autowired
	private EditorialRepo editorialRepo;

	@Override
	public PaginaResponseDTO<EditorialE> listar(String filtro, Integer estado, int pagina) {
		String texto = (filtro == null || filtro.isBlank()) ? null : filtro.trim();
		Page<EditorialE> resultado = editorialRepo.buscar(texto, estado,
				PageRequest.of(Math.max(pagina, 0), TAMANIO_PAGINA));
		return PaginaResponseDTO.<EditorialE>builder().contenido(resultado.getContent())
				.paginaActual(resultado.getNumber()).totalPaginas(resultado.getTotalPages())
				.totalElementos(resultado.getTotalElements()).build();
	}

	@Override
	public EditorialE obtener(Integer code) {
		return editorialRepo.findById(code)
				.orElseThrow(() -> new ResourceNotFoundException("Editorial no encontrada."));
	}

	@Override
	public EditorialE crear(EditorialRequestDTO request) {
		EditorialE editorial = EditorialE.builder().nombre(request.getNombre().trim()).estado(1).build();
		return editorialRepo.save(editorial);
	}

	@Override
	@Transactional
	public EditorialE modificar(Integer code, EditorialRequestDTO request) {
		EditorialE editorial = obtener(code);
		editorial.setNombre(request.getNombre().trim());
		return editorialRepo.save(editorial);
	}

	@Override
	@Transactional
	public void darDeBaja(Integer code) {
		EditorialE editorial = obtener(code);
		editorial.setEstado(0);
		editorialRepo.save(editorial);
	}

	@Override
	@Transactional
	public void habilitar(Integer code) {
		EditorialE editorial = obtener(code);
		editorial.setEstado(1);
		editorialRepo.save(editorial);
	}
}
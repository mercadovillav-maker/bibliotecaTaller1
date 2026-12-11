package com.biblioteca.biblioteca.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.biblioteca.biblioteca.dto.request.AutorRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.AutorE;
import com.biblioteca.biblioteca.repository.AutorRepo;
import com.biblioteca.biblioteca.service.IAutorService;

@Service
public class AutorServiceImpl implements IAutorService {

	private static final int TAMANIO_PAGINA = 15;

	@Autowired
	private AutorRepo autorRepo;

	@Override
	public PaginaResponseDTO<AutorE> listar(String filtro, Integer estado, int pagina) {
		String texto = (filtro == null || filtro.isBlank()) ? null : filtro.trim();
		Page<AutorE> resultado = autorRepo.buscar(texto, estado, PageRequest.of(Math.max(pagina, 0), TAMANIO_PAGINA));
		return PaginaResponseDTO.<AutorE>builder().contenido(resultado.getContent()).paginaActual(resultado.getNumber())
				.totalPaginas(resultado.getTotalPages()).totalElementos(resultado.getTotalElements()).build();
	}

	@Override
	public AutorE obtener(Integer coda) {
		return autorRepo.findById(coda).orElseThrow(() -> new ResourceNotFoundException("Autor no encontrado."));
	}

	@Override
	public AutorE crear(AutorRequestDTO request) {
		AutorE autor = AutorE.builder().nombre(request.getNombre().trim()).ap(request.getAp()).am(request.getAm())
				.genero(request.getGenero()).estado(1).build();
		return autorRepo.save(autor);
	}

	@Override
	@Transactional
	public AutorE modificar(Integer coda, AutorRequestDTO request) {
		AutorE autor = obtener(coda);
		autor.setNombre(request.getNombre().trim());
		autor.setAp(request.getAp());
		autor.setAm(request.getAm());
		autor.setGenero(request.getGenero());
		return autorRepo.save(autor);
	}

	@Override
	@Transactional
	public void darDeBaja(Integer coda) {
		AutorE autor = obtener(coda);
		autor.setEstado(0);
		autorRepo.save(autor);
	}

	@Override
	@Transactional
	public void habilitar(Integer coda) {
		AutorE autor = obtener(coda);
		autor.setEstado(1);
		autorRepo.save(autor);
	}
}
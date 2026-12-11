package com.biblioteca.biblioteca.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.biblioteca.biblioteca.dto.request.TipoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.TipoE;
import com.biblioteca.biblioteca.repository.TipoRepo;
import com.biblioteca.biblioteca.service.ITipoService;

@Service
public class TipoServiceImpl implements ITipoService {

	private static final int TAMANIO_PAGINA = 10;

	@Autowired
	private TipoRepo tipoRepo;

	@Override
	public PaginaResponseDTO<TipoE> listar(String filtro, Integer estado, int pagina) {
		String texto = (filtro == null || filtro.isBlank()) ? null : filtro.trim();
		Page<TipoE> resultado = tipoRepo.buscar(texto, estado, PageRequest.of(Math.max(pagina, 0), TAMANIO_PAGINA));
		return PaginaResponseDTO.<TipoE>builder().contenido(resultado.getContent()).paginaActual(resultado.getNumber())
				.totalPaginas(resultado.getTotalPages()).totalElementos(resultado.getTotalElements()).build();
	}

	@Override
	public TipoE obtener(Integer codtipo) {
		return tipoRepo.findById(codtipo).orElseThrow(() -> new ResourceNotFoundException("Tipo no encontrado."));
	}

	@Override
	public TipoE crear(TipoRequestDTO request) {
		TipoE tipo = TipoE.builder().nombre(request.getNombre().trim()).sw(request.getSw()).estado(1).build();
		return tipoRepo.save(tipo);
	}

	@Override
	@Transactional
	public TipoE modificar(Integer codtipo, TipoRequestDTO request) {
		TipoE tipo = obtener(codtipo);
		tipo.setNombre(request.getNombre().trim());
		tipo.setSw(request.getSw());
		return tipoRepo.save(tipo);
	}

	@Override
	@Transactional
	public void darDeBaja(Integer codtipo) {
		TipoE tipo = obtener(codtipo);
		tipo.setEstado(0);
		tipoRepo.save(tipo);
	}

	@Override
	@Transactional
	public void habilitar(Integer codtipo) {
		TipoE tipo = obtener(codtipo);
		tipo.setEstado(1);
		tipoRepo.save(tipo);
	}
}
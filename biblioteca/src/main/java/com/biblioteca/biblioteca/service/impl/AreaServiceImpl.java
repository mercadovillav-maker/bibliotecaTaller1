package com.biblioteca.biblioteca.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.biblioteca.biblioteca.dto.request.AreaRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.AreaE;
import com.biblioteca.biblioteca.repository.AreaRepo;
import com.biblioteca.biblioteca.service.IAreaService;

@Service
public class AreaServiceImpl implements IAreaService {

	private static final int TAMANIO_PAGINA = 10;

	@Autowired
	private AreaRepo areaRepo;

	@Override
	public PaginaResponseDTO<AreaE> listar(String filtro, Integer estado, int pagina) {
		String texto = (filtro == null || filtro.isBlank()) ? null : filtro.trim();
		Page<AreaE> resultado = areaRepo.buscar(texto, estado, PageRequest.of(Math.max(pagina, 0), TAMANIO_PAGINA));
		return PaginaResponseDTO.<AreaE>builder().contenido(resultado.getContent()).paginaActual(resultado.getNumber())
				.totalPaginas(resultado.getTotalPages()).totalElementos(resultado.getTotalElements()).build();
	}

	@Override
	public AreaE obtener(Integer coda) {
		return areaRepo.findById(coda).orElseThrow(() -> new ResourceNotFoundException("Área no encontrada."));
	}

	@Override
	public AreaE crear(AreaRequestDTO request) {
		AreaE area = AreaE.builder().nombre(request.getNombre().trim()).observacion(limpiar(request.getObservacion()))
				.estado(1).build();
		return areaRepo.save(area);
	}

	@Override
	@Transactional
	public AreaE modificar(Integer coda, AreaRequestDTO request) {
		AreaE area = obtener(coda);
		area.setNombre(request.getNombre().trim());
		area.setObservacion(limpiar(request.getObservacion()));
		return areaRepo.save(area);
	}

	@Override
	@Transactional
	public void darDeBaja(Integer coda) {
		AreaE area = obtener(coda);
		area.setEstado(0);
		areaRepo.save(area);
	}

	@Override
	@Transactional
	public void habilitar(Integer coda) {
		AreaE area = obtener(coda);
		area.setEstado(1);
		areaRepo.save(area);
	}

	private String limpiar(String texto) {
		return (texto == null || texto.isBlank()) ? null : texto.trim();
	}
}
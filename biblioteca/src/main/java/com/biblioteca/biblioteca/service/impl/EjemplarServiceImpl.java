package com.biblioteca.biblioteca.service.impl;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import com.biblioteca.biblioteca.dto.request.EjemplarRequestDTO;
import com.biblioteca.biblioteca.dto.response.EjemplarResponseDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.EjemplarE;
import com.biblioteca.biblioteca.repository.EjemplarRepo;
import com.biblioteca.biblioteca.repository.TextoRepo;
import com.biblioteca.biblioteca.service.IEjemplarService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EjemplarServiceImpl implements IEjemplarService {

	private final EjemplarRepo ejemplarRepo;
	private final TextoRepo textoRepo;

	private static final int TAMANIO_PAGINA = 10;

	@Override
	public PaginaResponseDTO<EjemplarResponseDTO> listar(Integer codt, Integer estado, int pagina) {
		Page<EjemplarE> page = ejemplarRepo.buscar(codt, estado, PageRequest.of(pagina, TAMANIO_PAGINA));
		return new PaginaResponseDTO<>(page.getContent().stream().map(this::aDTO).toList(), page.getNumber(),
				page.getTotalPages(), page.getTotalElements());
	}

	@Override
	public EjemplarResponseDTO obtener(Integer codinv) {
		return aDTO(buscarEntidad(codinv));
	}

	@Override
	public EjemplarResponseDTO crear(EjemplarRequestDTO dto) {
		textoRepo.findById(dto.getCodt())
				.orElseThrow(() -> new ResourceNotFoundException("Texto no encontrado con código: " + dto.getCodt()));

		EjemplarE e = EjemplarE.builder().codt(dto.getCodt()).disponible(1).estado(1).perResp(dto.getPerResp()).build();

		return aDTO(ejemplarRepo.save(e));
	}

	@Override
	public EjemplarResponseDTO darDeBaja(Integer codinv, String perAnula) {
		EjemplarE e = buscarEntidad(codinv);
		e.setEstado(0);
		e.setPerAnula(perAnula);
		return aDTO(ejemplarRepo.save(e));
	}

	@Override
	public EjemplarResponseDTO habilitar(Integer codinv) {
		EjemplarE e = buscarEntidad(codinv);
		e.setEstado(1);
		e.setPerAnula(null);
		return aDTO(ejemplarRepo.save(e));
	}

	private EjemplarE buscarEntidad(Integer codinv) {
		return ejemplarRepo.findById(codinv)
				.orElseThrow(() -> new ResourceNotFoundException("Ejemplar no encontrado con código: " + codinv));
	}

	private EjemplarResponseDTO aDTO(EjemplarE e) {
		EjemplarResponseDTO dto = new EjemplarResponseDTO();
		dto.setCodinv(e.getCodinv());
		dto.setCodt(e.getCodt());
		dto.setDisponible(e.getDisponible());
		dto.setEstado(e.getEstado());
		dto.setPerResp(e.getPerResp());
		dto.setPerAnula(e.getPerAnula());

		textoRepo.findById(e.getCodt()).ifPresent(t -> dto.setTituloTexto(t.getTitulo()));

		return dto;
	}
}
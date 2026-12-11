package com.biblioteca.biblioteca.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.biblioteca.biblioteca.dto.request.ProcesoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.ProcesoE;
import com.biblioteca.biblioteca.repository.ProcesoRepo;

import jakarta.validation.Valid;

@RestController
public class ProcesoController {

	@Autowired
	private ProcesoRepo procesoRepo;

	private static final int TAMANIO_PAGINA = 15;

	@GetMapping("/procesos")
	public ResponseEntity<PaginaResponseDTO<ProcesoE>> listar(@RequestParam(required = false) String filtro,
			@RequestParam(required = false) Integer estado, @RequestParam(defaultValue = "0") int pagina) {
		Page<ProcesoE> resultado = procesoRepo.buscar(filtro, estado,
				PageRequest.of(Math.max(pagina, 0), TAMANIO_PAGINA));
		PaginaResponseDTO<ProcesoE> respuesta = PaginaResponseDTO.<ProcesoE>builder().contenido(resultado.getContent())
				.paginaActual(resultado.getNumber()).totalPaginas(resultado.getTotalPages())
				.totalElementos(resultado.getTotalElements()).build();
		return ResponseEntity.ok(respuesta);
	}

	@GetMapping("/procesos/{codp}")
	public ResponseEntity<ProcesoE> obtener(@PathVariable Integer codp) {
		return ResponseEntity.ok(obtenerProceso(codp));
	}

	@PostMapping("/procesos")
	public ResponseEntity<ProcesoE> crear(@Valid @RequestBody ProcesoRequestDTO request) {
		ProcesoE proceso = ProcesoE.builder().nombre(request.getNombre()).enlace(request.getEnlace()).estado(1).build();
		proceso = procesoRepo.save(proceso);
		return ResponseEntity.status(HttpStatus.CREATED).body(proceso);
	}

	@PutMapping("/procesos/{codp}")
	public ResponseEntity<ProcesoE> modificar(@PathVariable Integer codp,
			@Valid @RequestBody ProcesoRequestDTO request) {
		ProcesoE proceso = obtenerProceso(codp);
		proceso.setNombre(request.getNombre());
		proceso.setEnlace(request.getEnlace());
		return ResponseEntity.ok(procesoRepo.save(proceso));
	}

	@PutMapping("/procesos/{codp}/baja")
	public ResponseEntity<Void> darDeBaja(@PathVariable Integer codp) {
		ProcesoE proceso = obtenerProceso(codp);
		proceso.setEstado(0);
		procesoRepo.save(proceso);
		return ResponseEntity.noContent().build();
	}

	@PutMapping("/procesos/{codp}/habilitar")
	public ResponseEntity<Void> habilitar(@PathVariable Integer codp) {
		ProcesoE proceso = obtenerProceso(codp);
		proceso.setEstado(1);
		procesoRepo.save(proceso);
		return ResponseEntity.noContent().build();
	}

	private ProcesoE obtenerProceso(Integer codp) {
		return procesoRepo.findById(codp).orElseThrow(() -> new ResourceNotFoundException("Proceso no encontrado."));
	}
}
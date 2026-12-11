package com.biblioteca.biblioteca.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.biblioteca.biblioteca.dto.request.AreaRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.model.AreaE;
import com.biblioteca.biblioteca.service.IAreaService;

import jakarta.validation.Valid;

@RestController
public class AreaController {

	@Autowired
	private IAreaService areaService;

	@GetMapping("/areas")
	public ResponseEntity<PaginaResponseDTO<AreaE>> listar(@RequestParam(required = false) String filtro,
			@RequestParam(required = false) Integer estado, @RequestParam(defaultValue = "0") int pagina) {
		return ResponseEntity.ok(areaService.listar(filtro, estado, pagina));
	}

	@GetMapping("/areas/{coda}")
	public ResponseEntity<AreaE> obtener(@PathVariable Integer coda) {
		return ResponseEntity.ok(areaService.obtener(coda));
	}

	@PostMapping("/areas")
	public ResponseEntity<AreaE> crear(@Valid @RequestBody AreaRequestDTO request) {
		return ResponseEntity.status(HttpStatus.CREATED).body(areaService.crear(request));
	}

	@PutMapping("/areas/{coda}")
	public ResponseEntity<AreaE> modificar(@PathVariable Integer coda, @Valid @RequestBody AreaRequestDTO request) {
		return ResponseEntity.ok(areaService.modificar(coda, request));
	}

	@PutMapping("/areas/{coda}/baja")
	public ResponseEntity<Void> darDeBaja(@PathVariable Integer coda) {
		areaService.darDeBaja(coda);
		return ResponseEntity.noContent().build();
	}

	@PutMapping("/areas/{coda}/habilitar")
	public ResponseEntity<Void> habilitar(@PathVariable Integer coda) {
		areaService.habilitar(coda);
		return ResponseEntity.noContent().build();
	}
}
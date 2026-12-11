package com.biblioteca.biblioteca.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.biblioteca.biblioteca.dto.request.EjemplarRequestDTO;
import com.biblioteca.biblioteca.dto.response.EjemplarResponseDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.service.IEjemplarService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/ejemplares")
@RequiredArgsConstructor
public class EjemplarController {

	private final IEjemplarService ejemplarService;

	@GetMapping
	public ResponseEntity<PaginaResponseDTO<EjemplarResponseDTO>> listar(@RequestParam(required = false) Integer codt,
			@RequestParam(required = false) Integer estado, @RequestParam(defaultValue = "0") int pagina) {
		return ResponseEntity.ok(ejemplarService.listar(codt, estado, pagina));
	}

	@GetMapping("/{codinv}")
	public ResponseEntity<EjemplarResponseDTO> obtener(@PathVariable Integer codinv) {
		return ResponseEntity.ok(ejemplarService.obtener(codinv));
	}

	@PostMapping
	public ResponseEntity<EjemplarResponseDTO> crear(@Valid @RequestBody EjemplarRequestDTO dto) {
		return ResponseEntity.ok(ejemplarService.crear(dto));
	}

	@PutMapping("/{codinv}/baja")
	public ResponseEntity<EjemplarResponseDTO> darDeBaja(@PathVariable Integer codinv, @RequestParam String perAnula) {
		return ResponseEntity.ok(ejemplarService.darDeBaja(codinv, perAnula));
	}

	@PutMapping("/{codinv}/habilitar")
	public ResponseEntity<EjemplarResponseDTO> habilitar(@PathVariable Integer codinv) {
		return ResponseEntity.ok(ejemplarService.habilitar(codinv));
	}
}
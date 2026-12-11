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

import com.biblioteca.biblioteca.dto.request.AutorRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.model.AutorE;
import com.biblioteca.biblioteca.service.IAutorService;

import jakarta.validation.Valid;

@RestController
public class AutorController {

	@Autowired
	private IAutorService autorService;

	@GetMapping("/autores")
	public ResponseEntity<PaginaResponseDTO<AutorE>> listar(@RequestParam(required = false) String filtro,
			@RequestParam(required = false) Integer estado, @RequestParam(defaultValue = "0") int pagina) {
		return ResponseEntity.ok(autorService.listar(filtro, estado, pagina));
	}

	@GetMapping("/autores/{coda}")
	public ResponseEntity<AutorE> obtener(@PathVariable Integer coda) {
		return ResponseEntity.ok(autorService.obtener(coda));
	}

	@PostMapping("/autores")
	public ResponseEntity<AutorE> crear(@Valid @RequestBody AutorRequestDTO request) {
		return ResponseEntity.status(HttpStatus.CREATED).body(autorService.crear(request));
	}

	@PutMapping("/autores/{coda}")
	public ResponseEntity<AutorE> modificar(@PathVariable Integer coda, @Valid @RequestBody AutorRequestDTO request) {
		return ResponseEntity.ok(autorService.modificar(coda, request));
	}

	@PutMapping("/autores/{coda}/baja")
	public ResponseEntity<Void> darDeBaja(@PathVariable Integer coda) {
		autorService.darDeBaja(coda);
		return ResponseEntity.noContent().build();
	}

	@PutMapping("/autores/{coda}/habilitar")
	public ResponseEntity<Void> habilitar(@PathVariable Integer coda) {
		autorService.habilitar(coda);
		return ResponseEntity.noContent().build();
	}
}
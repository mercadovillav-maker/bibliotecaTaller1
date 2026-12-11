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

import com.biblioteca.biblioteca.dto.request.EditorialRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.model.EditorialE;
import com.biblioteca.biblioteca.service.IEditorialService;

import jakarta.validation.Valid;

@RestController
public class EditorialController {

	@Autowired
	private IEditorialService editorialService;

	@GetMapping("/editoriales")
	public ResponseEntity<PaginaResponseDTO<EditorialE>> listar(@RequestParam(required = false) String filtro,
			@RequestParam(required = false) Integer estado, @RequestParam(defaultValue = "0") int pagina) {
		return ResponseEntity.ok(editorialService.listar(filtro, estado, pagina));
	}

	@GetMapping("/editoriales/{code}")
	public ResponseEntity<EditorialE> obtener(@PathVariable Integer code) {
		return ResponseEntity.ok(editorialService.obtener(code));
	}

	@PostMapping("/editoriales")
	public ResponseEntity<EditorialE> crear(@Valid @RequestBody EditorialRequestDTO request) {
		return ResponseEntity.status(HttpStatus.CREATED).body(editorialService.crear(request));
	}

	@PutMapping("/editoriales/{code}")
	public ResponseEntity<EditorialE> modificar(@PathVariable Integer code,
			@Valid @RequestBody EditorialRequestDTO request) {
		return ResponseEntity.ok(editorialService.modificar(code, request));
	}

	@PutMapping("/editoriales/{code}/baja")
	public ResponseEntity<Void> darDeBaja(@PathVariable Integer code) {
		editorialService.darDeBaja(code);
		return ResponseEntity.noContent().build();
	}

	@PutMapping("/editoriales/{code}/habilitar")
	public ResponseEntity<Void> habilitar(@PathVariable Integer code) {
		editorialService.habilitar(code);
		return ResponseEntity.noContent().build();
	}
}
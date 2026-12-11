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

import com.biblioteca.biblioteca.dto.request.TipoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.model.TipoE;
import com.biblioteca.biblioteca.service.ITipoService;

import jakarta.validation.Valid;

@RestController
public class TipoController {

	@Autowired
	private ITipoService tipoService;

	@GetMapping("/tipos")
	public ResponseEntity<PaginaResponseDTO<TipoE>> listar(@RequestParam(required = false) String filtro,
			@RequestParam(required = false) Integer estado, @RequestParam(defaultValue = "0") int pagina) {
		return ResponseEntity.ok(tipoService.listar(filtro, estado, pagina));
	}

	@GetMapping("/tipos/{codtipo}")
	public ResponseEntity<TipoE> obtener(@PathVariable Integer codtipo) {
		return ResponseEntity.ok(tipoService.obtener(codtipo));
	}

	@PostMapping("/tipos")
	public ResponseEntity<TipoE> crear(@Valid @RequestBody TipoRequestDTO request) {
		return ResponseEntity.status(HttpStatus.CREATED).body(tipoService.crear(request));
	}

	@PutMapping("/tipos/{codtipo}")
	public ResponseEntity<TipoE> modificar(@PathVariable Integer codtipo, @Valid @RequestBody TipoRequestDTO request) {
		return ResponseEntity.ok(tipoService.modificar(codtipo, request));
	}

	@PutMapping("/tipos/{codtipo}/baja")
	public ResponseEntity<Void> darDeBaja(@PathVariable Integer codtipo) {
		tipoService.darDeBaja(codtipo);
		return ResponseEntity.noContent().build();
	}

	@PutMapping("/tipos/{codtipo}/habilitar")
	public ResponseEntity<Void> habilitar(@PathVariable Integer codtipo) {
		tipoService.habilitar(codtipo);
		return ResponseEntity.noContent().build();
	}
}
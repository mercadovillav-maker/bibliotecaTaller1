package com.biblioteca.biblioteca.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.biblioteca.biblioteca.dto.request.PrestamoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.dto.response.PrestamoResponseDTO;
import com.biblioteca.biblioteca.service.IPrestamoService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/prestamos")
@RequiredArgsConstructor
public class PrestamoController {

	private final IPrestamoService prestamoService;

	@GetMapping
	public ResponseEntity<PaginaResponseDTO<PrestamoResponseDTO>> listar(@RequestParam(required = false) Integer ci,
			@RequestParam(required = false) Integer estado, @RequestParam(defaultValue = "0") int pagina) {
		return ResponseEntity.ok(prestamoService.listar(ci, estado, pagina));
	}

	// App móvil: préstamos del usuario que inició sesión (requiere token JWT)
	@GetMapping("/mis-prestamos")
	public ResponseEntity<List<PrestamoResponseDTO>> misPrestamos(Principal principal) {
		return ResponseEntity.ok(prestamoService.misPrestamos(principal.getName()));
	}

	@GetMapping("/{codp}")
	public ResponseEntity<PrestamoResponseDTO> obtener(@PathVariable Integer codp) {
		return ResponseEntity.ok(prestamoService.obtener(codp));
	}

	@PostMapping
	public ResponseEntity<PrestamoResponseDTO> crear(@Valid @RequestBody PrestamoRequestDTO dto) {
		return ResponseEntity.ok(prestamoService.crear(dto));
	}

	@PutMapping("/{codp}/anular")
	public ResponseEntity<PrestamoResponseDTO> anular(@PathVariable Integer codp) {
		return ResponseEntity.ok(prestamoService.anular(codp));
	}
}
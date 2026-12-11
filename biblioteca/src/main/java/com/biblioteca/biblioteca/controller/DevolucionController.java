package com.biblioteca.biblioteca.controller;

import java.time.LocalDate;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.biblioteca.biblioteca.dto.request.DevolucionRequestDTO;
import com.biblioteca.biblioteca.dto.response.DevolucionResponseDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.service.IDevolucionService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/devoluciones")
@RequiredArgsConstructor
public class DevolucionController {

	private final IDevolucionService devolucionService;

	@GetMapping
	public ResponseEntity<PaginaResponseDTO<DevolucionResponseDTO>> listar(
			@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fechaIni,
			@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fechaFin,
			@RequestParam(required = false) String estudiante, @RequestParam(required = false) Integer estado,
			@RequestParam(defaultValue = "0") int pagina) {
		return ResponseEntity.ok(devolucionService.listar(fechaIni, fechaFin, estudiante, estado, pagina));
	}

	@GetMapping("/{codd}")
	public ResponseEntity<DevolucionResponseDTO> obtener(@PathVariable Integer codd) {
		return ResponseEntity.ok(devolucionService.obtener(codd));
	}

	@PostMapping
	public ResponseEntity<DevolucionResponseDTO> registrar(@Valid @RequestBody DevolucionRequestDTO dto) {
		return ResponseEntity.ok(devolucionService.registrar(dto));
	}

	@PutMapping("/{codd}/anular")
	public ResponseEntity<DevolucionResponseDTO> anular(@PathVariable Integer codd) {
		return ResponseEntity.ok(devolucionService.anular(codd));
	}
}
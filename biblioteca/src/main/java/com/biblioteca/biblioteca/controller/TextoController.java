package com.biblioteca.biblioteca.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.biblioteca.biblioteca.dto.request.TextoRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.dto.response.TextoResponseDTO;
import com.biblioteca.biblioteca.model.AutorE;
import com.biblioteca.biblioteca.service.ITextoService;

import jakarta.validation.Valid;

@RestController
public class TextoController {

	@Autowired
	private ITextoService textoService;

	@GetMapping("/textos")
	public ResponseEntity<PaginaResponseDTO<TextoResponseDTO>> listar(@RequestParam(required = false) String filtro,
			@RequestParam(required = false) Integer estado, @RequestParam(required = false) Integer coda,
			@RequestParam(required = false) Integer code, @RequestParam(required = false) Integer codtipo,
			@RequestParam(defaultValue = "0") int pagina) {
		return ResponseEntity.ok(textoService.listar(filtro, estado, coda, code, codtipo, pagina));
	}

	@GetMapping("/textos/{codt}")
	public ResponseEntity<TextoResponseDTO> obtener(@PathVariable Integer codt) {
		return ResponseEntity.ok(textoService.obtener(codt));
	}

	@GetMapping("/textos/{codt}/autores")
	public ResponseEntity<List<AutorE>> listarAutores(@PathVariable Integer codt) {
		return ResponseEntity.ok(textoService.listarAutores(codt));
	}

	@PostMapping("/textos")
	public ResponseEntity<TextoResponseDTO> crear(@Valid @RequestBody TextoRequestDTO request) {
		return ResponseEntity.status(HttpStatus.CREATED).body(textoService.crear(request));
	}

	@PutMapping("/textos/{codt}")
	public ResponseEntity<TextoResponseDTO> modificar(@PathVariable Integer codt,
			@Valid @RequestBody TextoRequestDTO request) {
		return ResponseEntity.ok(textoService.modificar(codt, request));
	}

	@PutMapping("/textos/{codt}/baja")
	public ResponseEntity<Void> darDeBaja(@PathVariable Integer codt) {
		textoService.darDeBaja(codt);
		return ResponseEntity.noContent().build();
	}

	@PutMapping("/textos/{codt}/habilitar")
	public ResponseEntity<Void> habilitar(@PathVariable Integer codt) {
		textoService.habilitar(codt);
		return ResponseEntity.noContent().build();
	}

	@PostMapping("/textos/{codt}/documento")
	public ResponseEntity<Void> subirDocumento(@PathVariable Integer codt,
			@RequestParam("archivo") MultipartFile archivo) {
		textoService.subirDocumento(codt, archivo);
		return ResponseEntity.noContent().build();
	}

	@GetMapping("/textos/{codt}/documento")
	public ResponseEntity<Resource> verDocumento(@PathVariable Integer codt) {
		Resource recurso = textoService.obtenerDocumento(codt);
		return ResponseEntity.ok().contentType(MediaType.APPLICATION_PDF)
				.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"documento.pdf\"").body(recurso);
	}
}
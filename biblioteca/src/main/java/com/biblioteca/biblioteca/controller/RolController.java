package com.biblioteca.biblioteca.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.biblioteca.biblioteca.dto.request.RolRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.RolE;
import com.biblioteca.biblioteca.model.RolUsuarioE;
import com.biblioteca.biblioteca.repository.RolRepo;
import com.biblioteca.biblioteca.repository.RolUsuarioRepo;

import jakarta.validation.Valid;

@RestController
public class RolController {

	@Autowired
	private RolRepo rolRepo;

	@Autowired
	private RolUsuarioRepo rolUsuarioRepo;

	private static final int TAMANIO_PAGINA = 15;

	@GetMapping("/roles")
	public ResponseEntity<PaginaResponseDTO<RolE>> listar(@RequestParam(required = false) String filtro,
			@RequestParam(required = false) Integer estado, @RequestParam(defaultValue = "0") int pagina) {
		Page<RolE> resultado = rolRepo.buscar(filtro, estado, PageRequest.of(Math.max(pagina, 0), TAMANIO_PAGINA));
		PaginaResponseDTO<RolE> respuesta = PaginaResponseDTO.<RolE>builder().contenido(resultado.getContent())
				.paginaActual(resultado.getNumber()).totalPaginas(resultado.getTotalPages())
				.totalElementos(resultado.getTotalElements()).build();
		return ResponseEntity.ok(respuesta);
	}

	@GetMapping("/roles/{codr}")
	public ResponseEntity<RolE> obtener(@PathVariable Integer codr) {
		return ResponseEntity.ok(obtenerRol(codr));
	}

	@PostMapping("/roles")
	public ResponseEntity<RolE> crear(@Valid @RequestBody RolRequestDTO request) {
		RolE rol = RolE.builder().nombre(request.getNombre()).estado(1).build();
		rol = rolRepo.save(rol);
		return ResponseEntity.status(HttpStatus.CREATED).body(rol);
	}

	@PutMapping("/roles/{codr}")
	public ResponseEntity<RolE> modificar(@PathVariable Integer codr, @Valid @RequestBody RolRequestDTO request) {
		RolE rol = obtenerRol(codr);
		rol.setNombre(request.getNombre());
		return ResponseEntity.ok(rolRepo.save(rol));
	}

	@PutMapping("/roles/{codr}/baja")
	public ResponseEntity<Void> darDeBaja(@PathVariable Integer codr) {
		RolE rol = obtenerRol(codr);
		rol.setEstado(0);
		rolRepo.save(rol);
		return ResponseEntity.noContent().build();
	}

	@PutMapping("/roles/{codr}/habilitar")
	public ResponseEntity<Void> habilitar(@PathVariable Integer codr) {
		RolE rol = obtenerRol(codr);
		rol.setEstado(1);
		rolRepo.save(rol);
		return ResponseEntity.noContent().build();
	}

	@PostMapping("/roles/{codr}/usuarios/{login}")
	public ResponseEntity<?> asignarUsuarioARol(@PathVariable Integer codr, @PathVariable String login) {
		RolUsuarioE relacion = RolUsuarioE.builder().codr(codr).login(login).build();
		rolUsuarioRepo.save(relacion);
		return ResponseEntity.status(HttpStatus.CREATED).body("Usuario asignado al rol correctamente.");
	}

	@DeleteMapping("/roles/{codr}/usuarios/{login}")
	public ResponseEntity<Void> quitarUsuarioDeRol(@PathVariable Integer codr, @PathVariable String login) {
		rolUsuarioRepo.deleteById(new RolUsuarioE.RolUsuarioId(codr, login));
		return ResponseEntity.noContent().build();
	}

	private RolE obtenerRol(Integer codr) {
		return rolRepo.findById(codr).orElseThrow(() -> new ResourceNotFoundException("Rol no encontrado."));
	}
}
package com.biblioteca.biblioteca.controller;

import java.util.List;
import java.util.stream.Collectors;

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

import com.biblioteca.biblioteca.dto.request.MenuRequestDTO;
import com.biblioteca.biblioteca.dto.response.MenuConProcesosDTO;
import com.biblioteca.biblioteca.dto.response.PaginaResponseDTO;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.MenuE;
import com.biblioteca.biblioteca.model.MenuProcesoE;
import com.biblioteca.biblioteca.model.ProcesoE;
import com.biblioteca.biblioteca.model.RolE;
import com.biblioteca.biblioteca.model.RolMenuE;
import com.biblioteca.biblioteca.model.RolUsuarioE;
import com.biblioteca.biblioteca.repository.MenuProcesoRepo;
import com.biblioteca.biblioteca.repository.MenuRepo;
import com.biblioteca.biblioteca.repository.ProcesoRepo;
import com.biblioteca.biblioteca.repository.RolMenuRepo;
import com.biblioteca.biblioteca.repository.RolRepo;
import com.biblioteca.biblioteca.repository.RolUsuarioRepo;

import jakarta.validation.Valid;

@RestController
public class MenuController {

	@Autowired
	private RolUsuarioRepo rolUsuarioRepo;

	@Autowired
	private RolRepo rolRepo;

	@Autowired
	private RolMenuRepo rolMenuRepo;

	@Autowired
	private MenuRepo menuRepo;

	@Autowired
	private MenuProcesoRepo menuProcesoRepo;

	@Autowired
	private ProcesoRepo procesoRepo;

	@GetMapping("/usuarios/{login}/roles")
	public ResponseEntity<List<RolE>> obtenerRolesDeUsuario(@PathVariable String login) {
		List<Integer> codigosRol = rolUsuarioRepo.findByLogin(login).stream().map(RolUsuarioE::getCodr)
				.collect(Collectors.toList());

		List<RolE> roles = rolRepo.findAllById(codigosRol);
		return ResponseEntity.ok(roles);
	}

	@GetMapping("/roles/{codr}/menus")
	public ResponseEntity<List<MenuConProcesosDTO>> obtenerMenusDeRol(@PathVariable Integer codr) {

		List<Integer> codigosMenu = rolMenuRepo.findByCodr(codr).stream().map(RolMenuE::getCodm)
				.collect(Collectors.toList());

		List<MenuE> menus = menuRepo.findAllById(codigosMenu);

		List<MenuConProcesosDTO> resultado = menus.stream().map(menu -> {
			List<Integer> codigosProceso = menuProcesoRepo.findByCodm(menu.getCodm()).stream()
					.map(MenuProcesoE::getCodp).collect(Collectors.toList());

			List<ProcesoE> procesos = procesoRepo.findAllById(codigosProceso);

			return MenuConProcesosDTO.builder().codm(menu.getCodm()).nombre(menu.getNombre()).procesos(procesos)
					.build();
		}).collect(Collectors.toList());

		return ResponseEntity.ok(resultado);
	}

	private static final int TAMANIO_PAGINA = 15;

	@GetMapping("/menus")
	public ResponseEntity<PaginaResponseDTO<MenuE>> listar(@RequestParam(required = false) String filtro,
			@RequestParam(required = false) Integer estado, @RequestParam(defaultValue = "0") int pagina) {
		Page<MenuE> resultado = menuRepo.buscar(filtro, estado, PageRequest.of(Math.max(pagina, 0), TAMANIO_PAGINA));
		PaginaResponseDTO<MenuE> respuesta = PaginaResponseDTO.<MenuE>builder().contenido(resultado.getContent())
				.paginaActual(resultado.getNumber()).totalPaginas(resultado.getTotalPages())
				.totalElementos(resultado.getTotalElements()).build();
		return ResponseEntity.ok(respuesta);
	}

	@GetMapping("/menus/{codm}")
	public ResponseEntity<MenuE> obtener(@PathVariable Integer codm) {
		return ResponseEntity.ok(obtenerMenu(codm));
	}

	@PostMapping("/menus")
	public ResponseEntity<MenuE> crearMenu(@Valid @RequestBody MenuRequestDTO request) {
		MenuE menu = MenuE.builder().nombre(request.getNombre()).estado(1).build();
		menu = menuRepo.save(menu);
		return ResponseEntity.status(HttpStatus.CREATED).body(menu);
	}

	@PutMapping("/menus/{codm}")
	public ResponseEntity<MenuE> modificar(@PathVariable Integer codm, @Valid @RequestBody MenuRequestDTO request) {
		MenuE menu = obtenerMenu(codm);
		menu.setNombre(request.getNombre());
		return ResponseEntity.ok(menuRepo.save(menu));
	}

	@PutMapping("/menus/{codm}/baja")
	public ResponseEntity<Void> darDeBaja(@PathVariable Integer codm) {
		MenuE menu = obtenerMenu(codm);
		menu.setEstado(0);
		menuRepo.save(menu);
		return ResponseEntity.noContent().build();
	}

	@PutMapping("/menus/{codm}/habilitar")
	public ResponseEntity<Void> habilitar(@PathVariable Integer codm) {
		MenuE menu = obtenerMenu(codm);
		menu.setEstado(1);
		menuRepo.save(menu);
		return ResponseEntity.noContent().build();
	}

	@PostMapping("/roles/{codr}/menus/{codm}")
	public ResponseEntity<?> asignarMenuARol(@PathVariable Integer codr, @PathVariable Integer codm) {
		RolMenuE relacion = RolMenuE.builder().codr(codr).codm(codm).build();
		rolMenuRepo.save(relacion);
		return ResponseEntity.status(HttpStatus.CREATED).body("Menú asignado al rol correctamente.");
	}

	@DeleteMapping("/roles/{codr}/menus/{codm}")
	public ResponseEntity<Void> quitarMenuDeRol(@PathVariable Integer codr, @PathVariable Integer codm) {
		rolMenuRepo.deleteById(new RolMenuE.RolMenuId(codr, codm));
		return ResponseEntity.noContent().build();
	}

	@PostMapping("/menus/{codm}/procesos/{codp}")
	public ResponseEntity<?> asignarProcesoAMenu(@PathVariable Integer codm, @PathVariable Integer codp) {
		MenuProcesoE relacion = MenuProcesoE.builder().codm(codm).codp(codp).build();
		menuProcesoRepo.save(relacion);
		return ResponseEntity.status(HttpStatus.CREATED).body("Proceso asignado al menú correctamente.");
	}

	@DeleteMapping("/menus/{codm}/procesos/{codp}")
	public ResponseEntity<Void> quitarProcesoDeMenu(@PathVariable Integer codm, @PathVariable Integer codp) {
		menuProcesoRepo.deleteById(new MenuProcesoE.MenuProcesoId(codm, codp));
		return ResponseEntity.noContent().build();
	}

	@GetMapping("/menus/{codm}/procesos")
	public ResponseEntity<List<ProcesoE>> listarProcesosDeMenu(@PathVariable Integer codm) {
		List<Integer> codigosProceso = menuProcesoRepo.findByCodm(codm).stream().map(MenuProcesoE::getCodp)
				.collect(Collectors.toList());
		return ResponseEntity.ok(procesoRepo.findAllById(codigosProceso));
	}

	private MenuE obtenerMenu(Integer codm) {
		return menuRepo.findById(codm).orElseThrow(() -> new ResourceNotFoundException("Menú no encontrado."));
	}
}
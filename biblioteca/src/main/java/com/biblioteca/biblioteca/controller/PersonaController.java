package com.biblioteca.biblioteca.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.biblioteca.biblioteca.dto.request.AccesoRequestDTO;
import com.biblioteca.biblioteca.dto.request.AsignarRolesRequestDTO;
import com.biblioteca.biblioteca.dto.request.ModificarPasswordRequestDTO;
import com.biblioteca.biblioteca.dto.request.PersonaConTelefonosRequestDTO;
import com.biblioteca.biblioteca.dto.response.PaginaPersonasDTO;
import com.biblioteca.biblioteca.dto.response.PersonaResponseDTO;
import com.biblioteca.biblioteca.exception.ArchivoInvalidoException;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.DatoE;
import com.biblioteca.biblioteca.model.PersonaE;
import com.biblioteca.biblioteca.model.RolUsuarioE;
import com.biblioteca.biblioteca.model.TelefonoE;
import com.biblioteca.biblioteca.model.UsuarioE;
import com.biblioteca.biblioteca.repository.DatoRepo;
import com.biblioteca.biblioteca.repository.PersonaRepo;
import com.biblioteca.biblioteca.repository.RolRepo;
import com.biblioteca.biblioteca.repository.RolUsuarioRepo;
import com.biblioteca.biblioteca.repository.TelefonoRepo;
import com.biblioteca.biblioteca.repository.UsuarioRepo;

import jakarta.validation.Valid;

@RestController
public class PersonaController {

	@Autowired
	private PersonaRepo personaRepo;

	@Autowired
	private DatoRepo datoRepo;

	@Autowired
	private TelefonoRepo telefonoRepo;

	@Autowired
	private UsuarioRepo usuarioRepo;

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Autowired
	private RolRepo rolRepo;

	@Autowired
	private RolUsuarioRepo rolUsuarioRepo;

	private static final int TAMANIO_PAGINA = 15;

	// ---------- Crear (B-4.1) ----------
	@Transactional
	@PostMapping("/personas")
	public ResponseEntity<PersonaE> crearPersona(@Valid @RequestBody PersonaConTelefonosRequestDTO request) {

		PersonaE nuevaPersona = PersonaE.builder().nombre(request.getNombre()).ap(request.getAp()).am(request.getAm())
				.genero(request.getGenero()).estado(1).tipoper(request.getTipoper()).foto(request.getFoto()).build();

		nuevaPersona = personaRepo.save(nuevaPersona);

		if (request.getCi() != null) {
			DatoE dato = DatoE.builder().ci(request.getCi()).codper(nuevaPersona.getCodper()).build();
			datoRepo.save(dato);
		}

		if (request.getTelefonos() != null) {
			for (String numero : request.getTelefonos()) {
				TelefonoE telefono = TelefonoE.builder().codper(nuevaPersona.getCodper()).numero(numero).build();
				telefonoRepo.save(telefono);
			}
		}

		return ResponseEntity.status(HttpStatus.CREATED).body(nuevaPersona);
	}

	// ---------- Modificar datos (B-4.2) ----------
	@Transactional
	@PutMapping("/personas/{codper}")
	public ResponseEntity<PersonaResponseDTO> modificarPersona(@PathVariable Integer codper,
			@Valid @RequestBody PersonaConTelefonosRequestDTO request) {

		PersonaE persona = personaRepo.findById(codper)
				.orElseThrow(() -> new ResourceNotFoundException("Persona no encontrada."));

		persona.setNombre(request.getNombre());
		persona.setAp(request.getAp());
		persona.setAm(request.getAm());
		persona.setGenero(request.getGenero());
		persona.setTipoper(request.getTipoper());
		if (request.getFoto() != null) {
			persona.setFoto(request.getFoto());
		}
		personaRepo.save(persona);

		if (request.getCi() != null) {
			DatoE dato = datoRepo.findByCodper(codper).orElse(DatoE.builder().codper(codper).build());
			dato.setCi(request.getCi());
			datoRepo.save(dato);
		}

		telefonoRepo.deleteByCodper(codper);
		if (request.getTelefonos() != null) {
			for (String numero : request.getTelefonos()) {
				telefonoRepo.save(TelefonoE.builder().codper(codper).numero(numero).build());
			}
		}

		return ResponseEntity.ok(construirRespuesta(persona));
	}

	// ---------- Dar de baja (B-4.3) ----------
	@PutMapping("/personas/{codper}/baja")
	public ResponseEntity<Void> darDeBaja(@PathVariable Integer codper) {
		PersonaE persona = personaRepo.findById(codper)
				.orElseThrow(() -> new ResourceNotFoundException("Persona no encontrada."));
		persona.setEstado(0);
		personaRepo.save(persona);
		return ResponseEntity.noContent().build();
	}

	// ---------- Habilitar (B-4.4) ----------
	@PutMapping("/personas/{codper}/habilitar")
	public ResponseEntity<Void> habilitar(@PathVariable Integer codper) {
		PersonaE persona = personaRepo.findById(codper)
				.orElseThrow(() -> new ResourceNotFoundException("Persona no encontrada."));
		persona.setEstado(1);
		personaRepo.save(persona);
		return ResponseEntity.noContent().build();
	}

	// ---------- Asignar acceso nuevo (B-4.5) ----------
	@Transactional
	@PostMapping("/personas/{codper}/acceso")
	public ResponseEntity<?> asignarAcceso(@PathVariable Integer codper, @Valid @RequestBody AccesoRequestDTO request) {

		PersonaE persona = personaRepo.findById(codper)
				.orElseThrow(() -> new ResourceNotFoundException("Persona no encontrada."));

		if (usuarioRepo.existsByLogin(request.getLogin())) {
			return ResponseEntity.status(HttpStatus.CONFLICT)
					.body(Map.of("mensaje", "Ya existe un usuario con el login: " + request.getLogin()));
		}

		validarRoles(request.getRoles());

		UsuarioE nuevoUsuario = UsuarioE.builder().login(request.getLogin())
				.passwd(passwordEncoder.encode(request.getPassword())).estado(1).codper(persona.getCodper()).build();

		usuarioRepo.save(nuevoUsuario);

		sincronizarRoles(nuevoUsuario.getLogin(), request.getRoles());

		return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("mensaje", "Acceso asignado correctamente."));
	}

	// ---------- Modificar password de acceso existente (B-4.6) ----------
	@PutMapping("/personas/{codper}/acceso")
	public ResponseEntity<?> modificarPassword(@PathVariable Integer codper,
			@Valid @RequestBody ModificarPasswordRequestDTO request) {

		UsuarioE usuario = usuarioRepo.findByCodper(codper)
				.orElseThrow(() -> new ResourceNotFoundException("Esta persona todavía no tiene acceso asignado."));

		usuario.setPasswd(passwordEncoder.encode(request.getPassword()));
		usuarioRepo.save(usuario);

		return ResponseEntity.ok(Map.of("mensaje", "Contraseña actualizada correctamente."));
	}

	@GetMapping("/personas/{codper}")
	public ResponseEntity<PersonaResponseDTO> obtener(@PathVariable Integer codper) {
		PersonaE persona = personaRepo.findById(codper)
				.orElseThrow(() -> new ResourceNotFoundException("Persona no encontrada."));
		return ResponseEntity.ok(construirRespuesta(persona));
	}

	// ---------- Listar con filtro + paginación (B-4) ----------
	@GetMapping("/personas")
	public ResponseEntity<PaginaPersonasDTO> listar(@RequestParam(required = false) String filtro,
			@RequestParam(required = false) Integer estado, @RequestParam(required = false) String tipoper,
			@RequestParam(defaultValue = "0") int pagina) {

		Pageable pageable = PageRequest.of(pagina, TAMANIO_PAGINA);
		Page<PersonaE> resultado = personaRepo.buscar(filtro, estado, tipoper, pageable);

		List<PersonaResponseDTO> contenido = resultado.getContent().stream().map(this::construirRespuesta).toList();

		PaginaPersonasDTO pagina_ = PaginaPersonasDTO.builder().contenido(contenido).paginaActual(resultado.getNumber())
				.totalPaginas(resultado.getTotalPages()).totalElementos(resultado.getTotalElements()).build();

		return ResponseEntity.ok(pagina_);
	}

	// ---------- Subir foto ----------
	@PutMapping("/personas/{codper}/foto")
	public ResponseEntity<PersonaE> subirFoto(@PathVariable Integer codper,
			@RequestParam("archivo") MultipartFile archivo) throws IOException {

		PersonaE persona = personaRepo.findById(codper)
				.orElseThrow(() -> new ResourceNotFoundException("Persona no encontrada."));

		String extension = validarYObtenerExtension(archivo);

		String nombreCifrado = UUID.randomUUID().toString().replace("-", "") + extension;

		Path carpeta = Paths.get("uploads/fotos");
		Files.createDirectories(carpeta);
		archivo.transferTo(carpeta.resolve(nombreCifrado));

		persona.setFoto(nombreCifrado);
		personaRepo.save(persona);

		return ResponseEntity.ok(persona);
	}

	// ---------- Asignar / cambiar los roles de un usuario (definen sus menús)
	// ----------
	@Transactional
	@PutMapping("/personas/{codper}/roles")
	public ResponseEntity<?> asignarRoles(@PathVariable Integer codper,
			@Valid @RequestBody AsignarRolesRequestDTO request) {

		UsuarioE usuario = usuarioRepo.findByCodper(codper)
				.orElseThrow(() -> new ResourceNotFoundException("Esta persona todavía no tiene acceso asignado."));

		validarRoles(request.getRoles());
		sincronizarRoles(usuario.getLogin(), request.getRoles());

		return ResponseEntity.ok(Map.of("mensaje", "Roles actualizados correctamente."));
	}

	private void validarRoles(List<Integer> roles) {
		if (roles == null) {
			return;
		}
		for (Integer codr : roles) {
			if (!rolRepo.existsById(codr)) {
				throw new ResourceNotFoundException("El rol " + codr + " no existe.");
			}
		}
	}

	// Deja al usuario con exactamente los roles indicados: quita los que sobran y
	// agrega los nuevos
	private void sincronizarRoles(String login, List<Integer> roles) {
		if (roles == null) {
			return;
		}

		Set<Integer> porAsignar = new HashSet<>(roles);

		for (RolUsuarioE actual : rolUsuarioRepo.findByLogin(login)) {
			if (!porAsignar.remove(actual.getCodr())) {
				rolUsuarioRepo.delete(actual);
			}
		}

		for (Integer codr : porAsignar) {
			rolUsuarioRepo.save(RolUsuarioE.builder().codr(codr).login(login).build());
		}
	}

	// Identifica el formato REAL de la imagen por sus primeros bytes
	private String validarYObtenerExtension(MultipartFile archivo) throws IOException {
		if (archivo.isEmpty()) {
			throw new ArchivoInvalidoException("Debes seleccionar una imagen.");
		}

		byte[] cabecera = archivo.getInputStream().readNBytes(12);

		if (esPng(cabecera))
			return ".png";
		if (esJpeg(cabecera))
			return ".jpg";
		if (esGif(cabecera))
			return ".gif";
		if (esWebp(cabecera))
			return ".webp";

		throw new ArchivoInvalidoException("Formato no permitido. Solo se aceptan imágenes PNG, JPG, GIF o WEBP.");
	}

	private boolean esPng(byte[] b) {
		return b.length >= 4 && b[0] == (byte) 0x89 && b[1] == 0x50 && b[2] == 0x4E && b[3] == 0x47;
	}

	private boolean esJpeg(byte[] b) {
		return b.length >= 3 && b[0] == (byte) 0xFF && b[1] == (byte) 0xD8 && b[2] == (byte) 0xFF;
	}

	private boolean esGif(byte[] b) {
		return b.length >= 4 && b[0] == 0x47 && b[1] == 0x49 && b[2] == 0x46 && b[3] == 0x38;
	}

	private boolean esWebp(byte[] b) {
		return b.length >= 12 && b[0] == 0x52 && b[1] == 0x49 && b[2] == 0x46 && b[3] == 0x46 && b[8] == 0x57
				&& b[9] == 0x45 && b[10] == 0x42 && b[11] == 0x50;
	}

	// ---------- Helper: arma el DTO completo de una persona ----------
	private PersonaResponseDTO construirRespuesta(PersonaE persona) {
		Integer ci = datoRepo.findByCodper(persona.getCodper()).map(DatoE::getCi).orElse(null);
		List<String> telefonos = telefonoRepo.findByCodper(persona.getCodper()).stream().map(TelefonoE::getNumero)
				.toList();
		var usuarioOpt = usuarioRepo.findByCodper(persona.getCodper());

		return PersonaResponseDTO.builder().codper(persona.getCodper()).nombre(persona.getNombre()).ap(persona.getAp())
				.am(persona.getAm()).genero(persona.getGenero()).estado(persona.getEstado())
				.tipoper(persona.getTipoper()).foto(persona.getFoto()).ci(ci).telefonos(telefonos)
				.tieneAcceso(usuarioOpt.isPresent()).login(usuarioOpt.map(UsuarioE::getLogin).orElse(null)).build();
	}
}
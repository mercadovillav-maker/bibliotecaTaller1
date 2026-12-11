package com.biblioteca.biblioteca.controller;

import java.time.LocalDate;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.biblioteca.biblioteca.dto.request.LoginRequestDTO;
import com.biblioteca.biblioteca.dto.request.RegistroUsuarioRequestDTO;
import com.biblioteca.biblioteca.dto.response.AuthResponseDTO;
import com.biblioteca.biblioteca.dto.response.FechaResponseDTO;
import com.biblioteca.biblioteca.exception.CredencialesInvalidasException;
import com.biblioteca.biblioteca.exception.ResourceNotFoundException;
import com.biblioteca.biblioteca.model.DatoE;
import com.biblioteca.biblioteca.model.PersonaE;
import com.biblioteca.biblioteca.model.RolUsuarioE;
import com.biblioteca.biblioteca.model.UsuarioE;
import com.biblioteca.biblioteca.repository.DatoRepo;
import com.biblioteca.biblioteca.repository.PersonaRepo;
import com.biblioteca.biblioteca.repository.RolUsuarioRepo;
import com.biblioteca.biblioteca.repository.UsuarioRepo;
import com.biblioteca.biblioteca.security.jwt.JwtUtils;

import jakarta.validation.Valid;

@RestController
public class AuthController {

	@Autowired
	private AuthenticationManager authenticationManager;

	@Autowired
	private RolUsuarioRepo rolUsuarioRepo;

	@Autowired
	private UsuarioRepo usuarioRepo;

	@Autowired
	private JwtUtils jwtUtils;

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Autowired
	private PersonaRepo personaRepo;

	@Autowired
	private DatoRepo datoRepo;

	@PostMapping("/auth/login")
	public ResponseEntity<AuthResponseDTO> login(@Valid @RequestBody LoginRequestDTO loginRequest) {

		UsuarioE usuario = usuarioRepo.findByLogin(loginRequest.getLogin())
				.orElseThrow(() -> new ResourceNotFoundException("El usuario no existe en la base de datos."));

		if (!passwordEncoder.matches(loginRequest.getPassword(), usuario.getPasswd())) {
			throw new CredencialesInvalidasException("Contraseña incorrecta.");
		}

		PersonaE persona = personaRepo.findById(usuario.getCodper())
				.orElseThrow(() -> new ResourceNotFoundException("No se encontró la persona asociada a este usuario."));

		if (!usuario.isEnabled() || !Integer.valueOf(1).equals(persona.getEstado())) {
			throw new CredencialesInvalidasException("El usuario está dado de baja.");
		}

		String cedula = datoRepo.findByCodper(persona.getCodper()).map(dato -> String.valueOf(dato.getCi()))
				.orElse(null);

		String nombreCompleto = (persona.getNombre() + " " + (persona.getAp() != null ? persona.getAp() : "") + " "
				+ (persona.getAm() != null ? persona.getAm() : "")).trim().replaceAll("\\s+", " ");

		String token = jwtUtils.generateToken(usuario.getLogin());

		AuthResponseDTO response = AuthResponseDTO.builder().fecha(LocalDate.now()).cedula(cedula).user(nombreCompleto)
				.token(token).username(usuario.getLogin()).codper(persona.getCodper()).foto(persona.getFoto())
				.message("Inicio de sesión exitoso.").status(true).build();

		return ResponseEntity.ok(response);
	}

	@Transactional
	@PostMapping("/auth/registro")
	public ResponseEntity<String> registrar(@Valid @RequestBody RegistroUsuarioRequestDTO req) {

		if (usuarioRepo.existsByLogin(req.getLogin())) {
			throw new IllegalStateException("Ya existe un usuario con ese login.");
		}

		// Crear persona
		PersonaE persona = PersonaE.builder().nombre(req.getNombre()).ap(req.getApaterno()).am(req.getAmaterno())
				.genero(req.getGenero()).tipoper("P").estado(1).build();
		persona = personaRepo.save(persona);

		// Crear usuario
		UsuarioE usuario = UsuarioE.builder().login(req.getLogin()).passwd(passwordEncoder.encode(req.getPassword()))
				.codper(persona.getCodper()).estado(1).build();
		usuarioRepo.save(usuario);

		// Asignar rol
		RolUsuarioE rol = RolUsuarioE.builder().login(req.getLogin()).codr(req.getCodr()).build();
		rolUsuarioRepo.save(rol);

		// Guardar CI si viene
		if (req.getCi() != null) {
			DatoE dato = DatoE.builder().ci(req.getCi()).codper(persona.getCodper()).build();
			datoRepo.save(dato);
		}

		return ResponseEntity.ok("Usuario '" + req.getLogin() + "' creado exitosamente.");
	}

	@GetMapping("/auth/hash")
	public ResponseEntity<String> hash(@org.springframework.web.bind.annotation.RequestParam String pass) {
		return ResponseEntity.ok(passwordEncoder.encode(pass));
	}

	@GetMapping("/sistema/fecha")
	public ResponseEntity<FechaResponseDTO> obtenerFecha() {
		return ResponseEntity.ok(FechaResponseDTO.builder().fecha(LocalDate.now()).build());
	}

}
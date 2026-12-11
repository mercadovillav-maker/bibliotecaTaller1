package com.biblioteca.biblioteca.dto.request;

import java.util.List;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AccesoRequestDTO {

	@NotBlank(message = "El nombre de usuario es obligatorio.")
	private String login;

	@NotBlank(message = "La contraseña es obligatoria.")
	private String password;

	// Opcional: roles del usuario (definen qué menús verá)
	private List<Integer> roles;
}
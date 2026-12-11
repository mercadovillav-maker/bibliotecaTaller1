package com.biblioteca.biblioteca.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegistroUsuarioRequestDTO {

	@NotBlank
	private String login;

	@NotBlank
	private String password;

	@NotBlank
	private String nombre;

	@NotBlank
	private String apaterno;

	private String amaterno;

	@NotBlank
	private String genero; // "M" o "F"

	private Integer ci;

	@NotNull
	private Integer codr; // 1=Administrador, 2=Bibliotecario
}
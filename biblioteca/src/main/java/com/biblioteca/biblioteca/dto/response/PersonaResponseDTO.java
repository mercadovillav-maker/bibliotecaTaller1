package com.biblioteca.biblioteca.dto.response;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@AllArgsConstructor
@Builder
public class PersonaResponseDTO {
	private Integer codper;
	private String nombre;
	private String ap;
	private String am;
	private String genero;
	private Integer estado;
	private String tipoper;
	private String foto;
	private Integer ci;
	private List<String> telefonos;
	private Boolean tieneAcceso;
	private String login;
}
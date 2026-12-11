package com.biblioteca.biblioteca.dto.response;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class AuthResponseDTO {
	private LocalDate fecha;
	private String cedula;
	private String user;
	private String token;
	private String username;
	private Integer codper;
	private String foto;
	private String message;
	private Boolean status;
}
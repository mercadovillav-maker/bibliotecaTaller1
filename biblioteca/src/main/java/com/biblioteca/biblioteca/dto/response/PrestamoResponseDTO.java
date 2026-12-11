package com.biblioteca.biblioteca.dto.response;

import java.time.LocalDate;
import java.util.List;

import lombok.Data;

@Data
public class PrestamoResponseDTO {

	private Integer codp;
	private LocalDate fecha;
	private LocalDate fini;
	private LocalDate ffin;
	private Integer tipopres;
	private Integer estado;
	private Integer ci;
	private String login;
	private String nombrePersona;
	private List<DetallePrestamoDTO> detalle;

	@Data
	public static class DetallePrestamoDTO {
		private Integer codinv;
		private Integer codt;
		private String tituloTexto;
		private Integer estado;
	}
}
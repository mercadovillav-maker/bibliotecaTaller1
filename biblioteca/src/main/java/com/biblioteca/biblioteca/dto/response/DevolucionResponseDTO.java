package com.biblioteca.biblioteca.dto.response;

import java.time.LocalDate;
import java.util.List;

import lombok.Data;

@Data
public class DevolucionResponseDTO {

	private Integer codd;
	private LocalDate fecha;
	private Integer codp;
	private String login;
	private Integer estado;
	private String nombreEstudiante;
	private List<DetalleDevolucionDTO> detalle;

	@Data
	public static class DetalleDevolucionDTO {
		private Integer codinv;
		private Integer codt;
		private String tituloEjemplar;
	}
}
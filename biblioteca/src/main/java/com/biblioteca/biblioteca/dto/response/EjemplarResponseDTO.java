package com.biblioteca.biblioteca.dto.response;

import lombok.Data;

@Data
public class EjemplarResponseDTO {

	private Integer codinv;
	private Integer codt;
	private String tituloTexto;
	private Integer disponible;
	private Integer estado;
	private String perResp;
	private String perAnula;
}
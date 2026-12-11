package com.biblioteca.biblioteca.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class EjemplarRequestDTO {

	@NotNull(message = "El código de texto es obligatorio")
	private Integer codt;

	private String perResp;
}
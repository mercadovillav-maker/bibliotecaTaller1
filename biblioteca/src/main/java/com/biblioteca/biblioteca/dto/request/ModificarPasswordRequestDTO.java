package com.biblioteca.biblioteca.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ModificarPasswordRequestDTO {

	@NotBlank(message = "La contraseña es obligatoria.")
	private String password;
}
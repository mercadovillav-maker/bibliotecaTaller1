package com.biblioteca.biblioteca.dto.request;

import java.util.List;

import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AsignarRolesRequestDTO {

	@NotEmpty(message = "Debes seleccionar al menos un rol.")
	private List<Integer> roles;
}
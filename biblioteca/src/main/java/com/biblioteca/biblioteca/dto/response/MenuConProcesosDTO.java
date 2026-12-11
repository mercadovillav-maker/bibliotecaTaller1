package com.biblioteca.biblioteca.dto.response;

import java.util.List;

import com.biblioteca.biblioteca.model.ProcesoE;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class MenuConProcesosDTO {
	private Integer codm;
	private String nombre;
	private List<ProcesoE> procesos;
}
package com.biblioteca.biblioteca.model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "textos")
public class TextoE {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "codt")
	private Integer codt;

	@Column(name = "titulo", length = 150, nullable = false)
	private String titulo;

	@Column(name = "resumen", length = 1000)
	private String resumen;

	@Column(name = "isbn", length = 20)
	private String isbn;

	@Column(name = "edicion")
	private Integer edicion;

	@Column(name = "fechapub")
	private LocalDate fechapub;

	@Column(name = "coda", nullable = false)
	private Integer coda;

	@Column(name = "code", nullable = false)
	private Integer code;

	@Column(name = "estado", nullable = false)
	private Integer estado;
}
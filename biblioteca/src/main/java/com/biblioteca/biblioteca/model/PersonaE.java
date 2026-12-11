package com.biblioteca.biblioteca.model;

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
@Table(name = "personas")
public class PersonaE {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "codper")
	private Integer codper;

	@Column(name = "nombre", length = 60, nullable = false)
	private String nombre;

	@Column(name = "ap", length = 40)
	private String ap;

	@Column(name = "am", length = 40)
	private String am;

	@Column(name = "genero", length = 1, nullable = false)
	private String genero;

	@Column(name = "estado", nullable = false)
	private Integer estado;

	@Column(name = "tipoper", length = 1, nullable = false)
	private String tipoper;

	@Column(name = "foto", length = 40)
	private String foto;
}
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
@Table(name = "prestamos")
public class PrestamoE {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "codpre")
	private Integer codpre;

	@Column(name = "codinv", nullable = false)
	private Integer codinv;

	@Column(name = "codper", nullable = false)
	private Integer codper;

	@Column(name = "fecha_prestamo", nullable = false)
	private LocalDate fechaPrestamo;

	@Column(name = "fecha_devolucion", nullable = false)
	private LocalDate fechaDevolucion;

	@Column(name = "fecha_entrega")
	private LocalDate fechaEntrega;

	@Column(name = "per_resp", length = 15, nullable = false)
	private String perResp;

	@Column(name = "per_entrega", length = 15)
	private String perEntrega;

	@Column(name = "estado", nullable = false)
	private Integer estado;
}
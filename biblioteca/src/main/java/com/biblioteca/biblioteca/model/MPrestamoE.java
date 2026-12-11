package com.biblioteca.biblioteca.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "mprestamo")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MPrestamoE {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer codp;

	private LocalDate fecha;
	private LocalDate fini;
	private LocalDate ffin;
	private Integer tipopres;
	private Integer estado;
	private Integer ci;
	private String login;
}
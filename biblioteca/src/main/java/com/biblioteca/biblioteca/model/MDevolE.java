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
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "mdevol")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MDevolE {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "codd")
	private Integer codd;

	@Column(name = "fecha", nullable = false)
	private LocalDate fecha;

	@Column(name = "codp", nullable = false)
	private Integer codp;

	@Column(name = "login")
	private String login;

	@Column(name = "estado", nullable = false)
	private Integer estado;
}
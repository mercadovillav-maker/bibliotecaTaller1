package com.biblioteca.biblioteca.model;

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
@Table(name = "ejemplares")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EjemplarE {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer codinv;

	@Column(nullable = false)
	private Integer codt;

	@Column(nullable = false)
	private Integer disponible;

	@Column(nullable = false)
	private Integer estado;

	@Column(name = "per_resp")
	private String perResp;

	@Column(name = "per_anula")
	private String perAnula;
}
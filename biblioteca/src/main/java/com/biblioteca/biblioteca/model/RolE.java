// model/RolE.java  (reemplaza al enum que borraste)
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
@Table(name = "roles")
public class RolE {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "codr")
	private Integer codr;

	@Column(name = "nombre", length = 40, nullable = false)
	private String nombre;

	@Column(name = "estado", nullable = false)
	private Integer estado;
}
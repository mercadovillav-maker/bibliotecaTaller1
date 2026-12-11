package com.biblioteca.biblioteca.model;

import jakarta.persistence.Embeddable;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "dprestamo")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DPrestamoE {

	@EmbeddedId
	private DPrestamoId id;

	private Integer estado;

	@Embeddable
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	public static class DPrestamoId implements java.io.Serializable {
		private Integer codp;
		private Integer codinv;
	}
}
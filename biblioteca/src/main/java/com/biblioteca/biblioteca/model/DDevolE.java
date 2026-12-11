package com.biblioteca.biblioteca.model;

import java.io.Serializable;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "ddevol")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DDevolE {

	@EmbeddedId
	private DDevolId id;

	@Embeddable
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	public static class DDevolId implements Serializable {
		@Column(name = "codd")
		private Integer codd;

		@Column(name = "codinv")
		private Integer codinv;
	}
}
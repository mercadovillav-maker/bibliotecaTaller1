package com.biblioteca.biblioteca.model;

import java.io.Serializable;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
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
@IdClass(EscribenE.EscribenId.class)
@Table(name = "escriben")
public class EscribenE {

	@Id
	@Column(name = "coda")
	private Integer coda;

	@Id
	@Column(name = "codt")
	private Integer codt;

	@Getter
	@Setter
	@NoArgsConstructor
	@AllArgsConstructor
	public static class EscribenId implements Serializable {
		private Integer coda;
		private Integer codt;
	}
}
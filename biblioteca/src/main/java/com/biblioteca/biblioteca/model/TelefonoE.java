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
@IdClass(TelefonoE.TelefonoId.class)
@Table(name = "telefonos")
public class TelefonoE {

	@Id
	@Column(name = "codper")
	private Integer codper;

	@Id
	@Column(name = "numero")
	private String numero;

	@Getter
	@Setter
	@NoArgsConstructor
	@AllArgsConstructor
	public static class TelefonoId implements Serializable {
		private Integer codper;
		private String numero;
	}
}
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
@IdClass(TipoTexE.TipoTexId.class)
@Table(name = "tipotex")
public class TipoTexE {

	@Id
	@Column(name = "codt")
	private Integer codt;

	@Id
	@Column(name = "codtipo")
	private Integer codtipo;

	@Column(name = "docum", length = 200)
	private String docum;

	@Getter
	@Setter
	@NoArgsConstructor
	@AllArgsConstructor
	public static class TipoTexId implements Serializable {
		private Integer codt;
		private Integer codtipo;
	}
}
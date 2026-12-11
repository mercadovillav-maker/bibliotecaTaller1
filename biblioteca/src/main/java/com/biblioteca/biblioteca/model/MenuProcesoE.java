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
@IdClass(MenuProcesoE.MenuProcesoId.class)
@Table(name = "mepro")
public class MenuProcesoE {

	@Id
	@Column(name = "codm")
	private Integer codm;

	@Id
	@Column(name = "codp")
	private Integer codp;

	@Getter
	@Setter
	@NoArgsConstructor
	@AllArgsConstructor
	public static class MenuProcesoId implements Serializable {
		private Integer codm;
		private Integer codp;
	}
}
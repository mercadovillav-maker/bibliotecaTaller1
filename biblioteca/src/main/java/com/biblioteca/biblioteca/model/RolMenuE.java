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
@IdClass(RolMenuE.RolMenuId.class)
@Table(name = "rolme")
public class RolMenuE {

	@Id
	@Column(name = "codr")
	private Integer codr;

	@Id
	@Column(name = "codm")
	private Integer codm;

	@Getter
	@Setter
	@NoArgsConstructor
	@AllArgsConstructor
	public static class RolMenuId implements Serializable {
		private Integer codr;
		private Integer codm;
	}
}
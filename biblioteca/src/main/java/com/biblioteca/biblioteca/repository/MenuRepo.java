package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.MenuE;

public interface MenuRepo extends JpaRepository<MenuE, Integer> {

	@Query("SELECT m FROM MenuE m WHERE "
			+ "(:filtro IS NULL OR LOWER(m.nombre) LIKE LOWER(CONCAT('%', CAST(:filtro AS string), '%'))) "
			+ "AND (:estado IS NULL OR m.estado = :estado) ORDER BY m.nombre ASC")
	Page<MenuE> buscar(@Param("filtro") String filtro, @Param("estado") Integer estado, Pageable pageable);
}
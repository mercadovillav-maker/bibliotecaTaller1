package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.EditorialE;

public interface EditorialRepo extends JpaRepository<EditorialE, Integer> {

	@Query("SELECT e FROM EditorialE e WHERE "
			+ "(:filtro IS NULL OR LOWER(e.nombre) LIKE LOWER(CONCAT('%', CAST(:filtro AS string), '%'))) "
			+ "AND (:estado IS NULL OR e.estado = :estado) ORDER BY e.nombre ASC")
	Page<EditorialE> buscar(@Param("filtro") String filtro, @Param("estado") Integer estado, Pageable pageable);
}
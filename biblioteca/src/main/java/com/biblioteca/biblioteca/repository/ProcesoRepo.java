package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.ProcesoE;

public interface ProcesoRepo extends JpaRepository<ProcesoE, Integer> {

	@Query("SELECT p FROM ProcesoE p WHERE "
			+ "(:filtro IS NULL OR LOWER(p.nombre) LIKE LOWER(CONCAT('%', CAST(:filtro AS string), '%'))) "
			+ "AND (:estado IS NULL OR p.estado = :estado) ORDER BY p.nombre ASC")
	Page<ProcesoE> buscar(@Param("filtro") String filtro, @Param("estado") Integer estado, Pageable pageable);
}
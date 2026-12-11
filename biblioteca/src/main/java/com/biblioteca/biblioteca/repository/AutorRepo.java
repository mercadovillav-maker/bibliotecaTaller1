package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.AutorE;

public interface AutorRepo extends JpaRepository<AutorE, Integer> {

	@Query("SELECT a FROM AutorE a WHERE "
			+ "(:filtro IS NULL OR LOWER(CONCAT(a.nombre, ' ', COALESCE(a.ap,''), ' ', COALESCE(a.am,''))) LIKE LOWER(CONCAT('%', CAST(:filtro AS string), '%'))) "
			+ "AND (:estado IS NULL OR a.estado = :estado) ORDER BY a.nombre ASC")
	Page<AutorE> buscar(@Param("filtro") String filtro, @Param("estado") Integer estado, Pageable pageable);
}
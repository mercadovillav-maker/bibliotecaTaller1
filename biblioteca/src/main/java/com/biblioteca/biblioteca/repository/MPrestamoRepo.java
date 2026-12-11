package com.biblioteca.biblioteca.repository;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.MPrestamoE;

public interface MPrestamoRepo extends JpaRepository<MPrestamoE, Integer> {

	// Préstamos de un estudiante (por su CI), los más recientes primero. Usado por la app móvil.
	List<MPrestamoE> findByCiOrderByCodpDesc(Integer ci);

	@Query("""
			SELECT m FROM MPrestamoE m
			WHERE (:ci IS NULL OR m.ci = :ci)
			  AND (:estado IS NULL OR m.estado = :estado)
			""")
	Page<MPrestamoE> buscar(@Param("ci") Integer ci, @Param("estado") Integer estado, Pageable pageable);
}
package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.PrestamoE;

public interface PrestamoRepo extends JpaRepository<PrestamoE, Integer> {

	@Query("SELECT p FROM PrestamoE p WHERE " + "(:codper IS NULL OR p.codper = :codper) "
			+ "AND (:estado IS NULL OR p.estado = :estado) ORDER BY p.fechaPrestamo DESC")
	Page<PrestamoE> buscar(@Param("codper") Integer codper, @Param("estado") Integer estado, Pageable pageable);
}
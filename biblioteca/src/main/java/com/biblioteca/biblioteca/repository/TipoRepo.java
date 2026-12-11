package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.TipoE;

public interface TipoRepo extends JpaRepository<TipoE, Integer> {

	@Query("SELECT t FROM TipoE t WHERE "
			+ "(:filtro IS NULL OR LOWER(t.nombre) LIKE LOWER(CONCAT('%', CAST(:filtro AS string), '%'))) "
			+ "AND (:estado IS NULL OR t.estado = :estado) ORDER BY t.nombre ASC")
	Page<TipoE> buscar(@Param("filtro") String filtro, @Param("estado") Integer estado, Pageable pageable);
}
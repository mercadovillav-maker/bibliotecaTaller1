package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.PersonaE;

public interface PersonaRepo extends JpaRepository<PersonaE, Integer> {

	@Query("SELECT p FROM PersonaE p WHERE "
			+ "(:filtro IS NULL OR LOWER(CONCAT(p.nombre, ' ', COALESCE(p.ap,''), ' ', COALESCE(p.am,''))) LIKE LOWER(CONCAT('%', CAST(:filtro AS string), '%'))) "
			+ "AND (:estado IS NULL OR p.estado = :estado) "
			+ "AND (:tipoper IS NULL OR p.tipoper = CAST(:tipoper AS string)) " + "ORDER BY p.nombre ASC")
	Page<PersonaE> buscar(@Param("filtro") String filtro, @Param("estado") Integer estado,
			@Param("tipoper") String tipoper, Pageable pageable);
}
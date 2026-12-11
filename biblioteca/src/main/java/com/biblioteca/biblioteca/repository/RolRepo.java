package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.RolE;

public interface RolRepo extends JpaRepository<RolE, Integer> {

	@Query("SELECT r FROM RolE r WHERE "
			+ "(:filtro IS NULL OR LOWER(r.nombre) LIKE LOWER(CONCAT('%', CAST(:filtro AS string), '%'))) "
			+ "AND (:estado IS NULL OR r.estado = :estado) ORDER BY r.nombre ASC")
	Page<RolE> buscar(@Param("filtro") String filtro, @Param("estado") Integer estado, Pageable pageable);
}
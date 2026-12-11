package com.biblioteca.biblioteca.repository;

import java.time.LocalDate;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.MDevolE;

public interface MDevolRepo extends JpaRepository<MDevolE, Integer> {

	@Query("""
			SELECT d FROM MDevolE d
			WHERE (:fechaIni IS NULL OR d.fecha >= :fechaIni)
			  AND (:fechaFin IS NULL OR d.fecha <= :fechaFin)
			  AND (:estado IS NULL OR d.estado = :estado)
			  AND (:estudiante IS NULL OR EXISTS (
			      SELECT 1 FROM MPrestamoE m, DatoE dat, PersonaE p
			      WHERE m.codp = d.codp
			        AND dat.ci = m.ci
			        AND p.codper = dat.codper
			        AND LOWER(CONCAT(p.nombre, ' ', COALESCE(p.ap,''), ' ', COALESCE(p.am,'')))
			            LIKE LOWER(CONCAT('%', CAST(:estudiante AS string), '%'))
			  ))
			ORDER BY d.codd DESC
			""")
	Page<MDevolE> buscar(@Param("fechaIni") LocalDate fechaIni, @Param("fechaFin") LocalDate fechaFin,
			@Param("estudiante") String estudiante, @Param("estado") Integer estado, Pageable pageable);
}
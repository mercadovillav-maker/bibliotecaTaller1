package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.TextoE;

public interface TextoRepo extends JpaRepository<TextoE, Integer> {

	@Query("SELECT t FROM TextoE t WHERE "
			+ "(:filtro IS NULL OR LOWER(t.titulo) LIKE LOWER(CONCAT('%', CAST(:filtro AS string), '%')) "
			+ "OR EXISTS (SELECT 1 FROM EscribenE e, AutorE a WHERE e.codt = t.codt AND a.coda = e.coda "
			+ "AND LOWER(CONCAT(a.nombre, ' ', COALESCE(a.ap,''), ' ', COALESCE(a.am,''))) "
			+ "LIKE LOWER(CONCAT('%', CAST(:filtro AS string), '%')))) "
			+ "AND (:estado IS NULL OR t.estado = :estado) " + "AND (:coda IS NULL OR t.coda = :coda) "
			+ "AND (:code IS NULL OR t.code = :code) " + "AND (:codtipo IS NULL OR EXISTS (SELECT 1 FROM TipoTexE tt "
			+ "WHERE tt.codt = t.codt AND tt.codtipo = :codtipo)) " + "ORDER BY t.titulo ASC")
	Page<TextoE> buscar(@Param("filtro") String filtro, @Param("estado") Integer estado, @Param("coda") Integer coda,
			@Param("code") Integer code, @Param("codtipo") Integer codtipo, Pageable pageable);
}
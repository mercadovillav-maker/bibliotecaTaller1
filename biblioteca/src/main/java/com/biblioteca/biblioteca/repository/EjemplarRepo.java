package com.biblioteca.biblioteca.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.biblioteca.biblioteca.model.EjemplarE;

public interface EjemplarRepo extends JpaRepository<EjemplarE, Integer> {

	@Query("""
			SELECT e FROM EjemplarE e
			WHERE (:codt IS NULL OR e.codt = :codt)
			  AND (:estado IS NULL OR e.estado = :estado)
			""")
	Page<EjemplarE> buscar(@Param("codt") Integer codt, @Param("estado") Integer estado, Pageable pageable);

	boolean existsByCodinv(Integer codinv);
}
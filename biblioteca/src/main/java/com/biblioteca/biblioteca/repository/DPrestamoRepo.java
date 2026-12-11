package com.biblioteca.biblioteca.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.biblioteca.biblioteca.model.DPrestamoE;

public interface DPrestamoRepo extends JpaRepository<DPrestamoE, DPrestamoE.DPrestamoId> {

	List<DPrestamoE> findByIdCodp(Integer codp);

	boolean existsByIdCodinvAndEstado(Integer codinv, Integer estado);
}
package com.biblioteca.biblioteca.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.biblioteca.biblioteca.model.DatoE;

public interface DatoRepo extends JpaRepository<DatoE, Integer> {
	Optional<DatoE> findByCodper(Integer codper);
}
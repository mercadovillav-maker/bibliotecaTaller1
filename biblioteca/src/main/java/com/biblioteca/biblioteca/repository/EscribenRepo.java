package com.biblioteca.biblioteca.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.biblioteca.biblioteca.model.EscribenE;

public interface EscribenRepo extends JpaRepository<EscribenE, EscribenE.EscribenId> {

	List<EscribenE> findByCodt(Integer codt);
}
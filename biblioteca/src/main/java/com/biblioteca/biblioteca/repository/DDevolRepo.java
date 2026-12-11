package com.biblioteca.biblioteca.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.biblioteca.biblioteca.model.DDevolE;

public interface DDevolRepo extends JpaRepository<DDevolE, DDevolE.DDevolId> {

	List<DDevolE> findByIdCodd(Integer codd);
}
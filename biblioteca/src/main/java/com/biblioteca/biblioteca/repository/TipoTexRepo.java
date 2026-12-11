package com.biblioteca.biblioteca.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.biblioteca.biblioteca.model.TipoTexE;

public interface TipoTexRepo extends JpaRepository<TipoTexE, TipoTexE.TipoTexId> {

	List<TipoTexE> findByCodt(Integer codt);
}
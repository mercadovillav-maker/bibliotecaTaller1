package com.biblioteca.biblioteca.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.biblioteca.biblioteca.model.MenuProcesoE;

public interface MenuProcesoRepo extends JpaRepository<MenuProcesoE, MenuProcesoE.MenuProcesoId> {
	List<MenuProcesoE> findByCodm(Integer codm);
}
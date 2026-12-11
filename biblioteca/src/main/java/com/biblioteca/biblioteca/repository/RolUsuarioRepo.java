package com.biblioteca.biblioteca.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.biblioteca.biblioteca.model.RolUsuarioE;

public interface RolUsuarioRepo extends JpaRepository<RolUsuarioE, RolUsuarioE.RolUsuarioId> {
	List<RolUsuarioE> findByLogin(String login);
}
package com.biblioteca.biblioteca.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.biblioteca.biblioteca.model.UsuarioE;

public interface UsuarioRepo extends JpaRepository<UsuarioE, String> {

	Optional<UsuarioE> findByLogin(String login);

	boolean existsByLogin(String login);

	Optional<UsuarioE> findByCodper(Integer codper);

	boolean existsByCodper(Integer codper);
}
package com.biblioteca.biblioteca.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

import com.biblioteca.biblioteca.model.TelefonoE;

public interface TelefonoRepo extends JpaRepository<TelefonoE, TelefonoE.TelefonoId> {
	List<TelefonoE> findByCodper(Integer codper);

	@Transactional
	void deleteByCodper(Integer codper);
}
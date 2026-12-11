package com.biblioteca.biblioteca.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.biblioteca.biblioteca.model.RolMenuE;

public interface RolMenuRepo extends JpaRepository<RolMenuE, RolMenuE.RolMenuId> {
	List<RolMenuE> findByCodr(Integer codr);
}
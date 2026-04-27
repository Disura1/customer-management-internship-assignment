package com.convergence.customer_management.repository;
import com.convergence.customer_management.model.Country;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CountryRepository extends JpaRepository<Country, Integer> { }
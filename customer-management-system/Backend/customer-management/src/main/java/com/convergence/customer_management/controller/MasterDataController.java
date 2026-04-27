package com.convergence.customer_management.controller;

import com.convergence.customer_management.model.*;
import com.convergence.customer_management.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/master")
@CrossOrigin(origins = "http://localhost:3000") 
public class MasterDataController {

    @Autowired private CountryRepository countryRepo;
    @Autowired private CityRepository cityRepo;

    @GetMapping("/countries")
    public List<Country> getCountries() {
        return countryRepo.findAll();
    }

    @GetMapping("/cities/{countryId}")
    public List<City> getCities(@PathVariable Integer countryId) {
        return cityRepo.findByCountryId(countryId);
    }
}
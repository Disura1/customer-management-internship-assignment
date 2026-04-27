package com.convergence.customer_management.controller;

import com.convergence.customer_management.model.Customer;
import com.convergence.customer_management.repository.CustomerRepository;
import com.convergence.customer_management.service.ExcelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:3000")
public class CustomerController {

    @Autowired private CustomerRepository customerRepo;
    @Autowired private ExcelService excelService;

    @PostMapping("/save")
    public Customer saveCustomer(@RequestBody Customer customer) {
        return customerRepo.save(customer);
    }

    @GetMapping("/list")
    public List<Customer> getAllCustomers() {
        return customerRepo.findAll();
    }

    @DeleteMapping("/{id}")
    public void deleteCustomer(@PathVariable Long id) {
        customerRepo.deleteById(id);
    }

    @PutMapping("/{id}")
    public Customer updateCustomer(@PathVariable Long id, @RequestBody Customer details) {
        Customer existing = customerRepo.findById(id).orElseThrow();
        
        existing.setName(details.getName());
        existing.setDob(details.getDob()); 
        existing.setNic(details.getNic()); 
        existing.setMobileNumbers(details.getMobileNumbers()); 
        existing.setAddresses(details.getAddresses()); 
        existing.setParentCustomer(details.getParentCustomer()); 
        
        return customerRepo.save(existing);
    }

    @PostMapping("/upload")
    public void uploadExcel(@RequestParam("file") MultipartFile file) {
        try {
            excelService.saveBulkCustomers(file); 
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
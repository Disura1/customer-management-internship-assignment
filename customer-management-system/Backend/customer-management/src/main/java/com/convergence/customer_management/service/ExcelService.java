package com.convergence.customer_management.service;

import com.convergence.customer_management.model.*;
import com.convergence.customer_management.repository.*;
import org.apache.poi.ss.usermodel.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.*;
import java.util.Optional;
import org.apache.poi.ss.usermodel.DateUtil;

@Service
public class ExcelService {

    @Autowired private CustomerRepository customerRepo;
    
    @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public void saveBulkCustomers(MultipartFile file) throws Exception {
        try (Workbook workbook = WorkbookFactory.create(file.getInputStream())) {
            Sheet sheet = workbook.getSheetAt(0);
            int batchSize = 100; 
            List<Customer> batchList = new ArrayList<>();

            for (int i = 1; i <= sheet.getLastRowNum(); i++) {
                Row row = sheet.getRow(i);
                if (row == null) continue;

                String nic = getCellValueAsString(row.getCell(2)); 
                if (nic.isEmpty()) continue;

                Optional<Customer> existingOpt = customerRepo.findByNic(nic);
                
                Customer customerToSave;
                if (existingOpt.isPresent()) {
                    customerToSave = existingOpt.get();
                } else {
                    customerToSave = new Customer();
                    customerToSave.setNic(nic);
                }

                customerToSave.setName(getCellValueAsString(row.getCell(0)));
                if (row.getCell(1) != null && DateUtil.isCellDateFormatted(row.getCell(1))) {
                    customerToSave.setDob(row.getCell(1).getDateCellValue());
                }

                batchList.add(customerToSave);

                if (i % batchSize == 0) {
                    customerRepo.saveAll(batchList);
                    customerRepo.flush();
                    batchList.clear();
                    entityManager.clear(); 
                }
            }
            // Save the final batch
            if (!batchList.isEmpty()) {
                customerRepo.saveAll(batchList);
            }
        }
    }

    private String getCellValueAsString(Cell cell) {
        if (cell == null) return "";
        switch (cell.getCellType()) {
            case STRING: return cell.getStringCellValue();
            case NUMERIC: return String.valueOf((long) cell.getNumericCellValue());
            default: return "";
        }
    }
}
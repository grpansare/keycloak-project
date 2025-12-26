package com.excel.service.controllers;

import com.excel.service.services.ExcelImportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;


import com.excel.service.services.PdfExportService;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.GetMapping;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

@RestController
@RequestMapping("/api/import")
@RequiredArgsConstructor
public class ImportController {

    private final ExcelImportService importService;
 
    private final PdfExportService pdfExportService;

    @PostMapping("/users")
    public ResponseEntity<String> uploadUsers(@RequestParam("file") MultipartFile file) {
        try {
            importService.importUsers(file);
            return ResponseEntity.ok("Users imported successfully");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error importing users: " + e.getMessage());
        }
    }

    @org.springframework.web.bind.annotation.GetMapping("/users")
    public ResponseEntity<java.util.List<com.excel.service.entities.UserRecord>> getUsers() {
        return ResponseEntity.ok(importService.getAllUsers());
    }


      @GetMapping("/users/export/pdf")
    public void exportToPDF(HttpServletResponse response) throws Exception {
        response.setContentType("application/pdf");
        DateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd_HH:mm:ss");
        String currentDateTime = dateFormatter.format(new Date());
        String headerKey = "Content-Disposition";
        String headerValue = "attachment; filename=users_" + currentDateTime + ".pdf";
        response.setHeader(headerKey, headerValue);
        java.util.List<com.excel.service.entities.UserRecord> listUsers = importService.getAllUsers();
        pdfExportService.export(listUsers, response);
    }
}

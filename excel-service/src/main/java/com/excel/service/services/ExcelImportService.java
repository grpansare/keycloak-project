package com.excel.service.services;

import com.excel.service.entities.UserRecord;
import com.excel.service.repositories.UserRecordRepository;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExcelImportService {

    private final UserRecordRepository repository;

    public void importUsers(MultipartFile file) throws IOException {
        List<UserRecord> users = new ArrayList<>();

        try (InputStream is = file.getInputStream(); Workbook workbook = new XSSFWorkbook(is)) {
            Sheet sheet = workbook.getSheetAt(0);
            Iterator<Row> rows = sheet.iterator();

            // Skip header row
            if (rows.hasNext()) {
                rows.next();
            }

            while (rows.hasNext()) {
                Row currentRow = rows.next();
                
                UserRecord user = UserRecord.builder()
                        .username(getCellValue(currentRow, 0))
                        .email(getCellValue(currentRow, 1))
                        .firstName(getCellValue(currentRow, 2))
                        .lastName(getCellValue(currentRow, 3))
                        .department(getCellValue(currentRow, 4))
                        .build();
                
                users.add(user);
            }
        }

        repository.saveAll(users);
    }

    private String getCellValue(Row row, int cellIndex) {
        if (row.getCell(cellIndex) == null) {
            return "";
        }
        // Basic cell type handling, can be improved
        return row.getCell(cellIndex).toString();
    }

    public List<UserRecord> getAllUsers() {
        return repository.findAll();
    }
}

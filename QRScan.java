package com.qrattendance.controller;

import com.qrattendance.model.QRScan;
import com.qrattendance.service.QRScanService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/scans")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class QRScanController {
    private final QRScanService qrScanService;
    
    @PostMapping
    public ResponseEntity<QRScan> saveScan(@RequestBody QRScan scan) {
        return ResponseEntity.ok(qrScanService.saveScan(scan));
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<QRScan>> getUserScans(@PathVariable Long userId) {
        return ResponseEntity.ok(qrScanService.getUserScans(userId));
    }
}
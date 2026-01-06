package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.LeaveRequest;
import com.example.demo.entity.Leave;
import com.example.demo.service.LeaveService;
import org.springframework.http.ResponseEntity;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/leave")
public class LeaveController {

    @Autowired
    private LeaveService leaveService;
    
    //Employee

    @PostMapping("/apply")
    public Leave applyLeave(@RequestBody LeaveRequest request) {
        return leaveService.applyLeave(request);
    }

    @GetMapping("/employee")
    public List<Leave> getMyLeaves(@RequestParam String email) {
        if (email == null || email.isEmpty()) {
            throw new RuntimeException("Employee email is required");
        }
        return leaveService.getLeavesByEmployee(email);
    }

     //Admin
    
    @GetMapping("/admin/all")
    public List<Leave> getAllLeaves() {
        List<Leave> leaves = leaveService.getAllLeaves();

        leaves.forEach(l -> {
            if (l.getEmployee() != null) {
                l.getEmployee().getName(); 
                l.getEmployee().getEmail();
            }
        });

        return leaves;
    }


    @PutMapping("/approve/{id}")
    public Leave approve(@PathVariable Long id) {
        return leaveService.approveLeave(id);
    }

    @PutMapping("/reject/{id}")
    public Leave reject(@PathVariable Long id) {
        return leaveService.rejectLeave(id);
    }
}

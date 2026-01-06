package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dto.LeaveRequest;
import com.example.demo.entity.Employee;
import com.example.demo.entity.Leave;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.repository.LeaveRepository;

@Service
public class LeaveServiceImpl implements LeaveService {

    @Autowired
    private LeaveRepository leaveRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Override
    public Leave applyLeave(LeaveRequest request) {

        if (request.getEmployeeEmail() == null || request.getEmployeeEmail().isEmpty()) {
            throw new RuntimeException("Employee email is required");
        }

        Employee employee = employeeRepository
                .findByEmail(request.getEmployeeEmail())
                .orElseThrow(() ->
                    new RuntimeException("Employee not found with email: " + request.getEmployeeEmail())
                );

        Leave leave = new Leave();
        leave.setEmployee(employee);
        leave.setType(Leave.LeaveType.valueOf(request.getType().toUpperCase()));
        leave.setStartDate(request.getStartDate());
        leave.setEndDate(request.getEndDate());
        leave.setReason(request.getReason());
        leave.setStatus("PENDING");

        return leaveRepository.save(leave);
    }

    @Override
    public List<Leave> getLeavesByEmployee(String email) {
        return leaveRepository.findByEmployeeEmail(email);
    }

    @Override
    public List<Leave> getAllLeaves() {
        return leaveRepository.findAll();
    }

    @Override
    public Leave approveLeave(Long id) {
        Leave leave = leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));
        leave.setStatus("APPROVED");
        return leaveRepository.save(leave);
    }

    @Override
    public Leave rejectLeave(Long id) {
        Leave leave = leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));
        leave.setStatus("REJECTED");
        return leaveRepository.save(leave);
    }
}

package com.example.demo.service;

import java.util.List;

import com.example.demo.dto.LeaveRequest;
import com.example.demo.entity.Leave;

public interface LeaveService {

    Leave applyLeave(LeaveRequest request);

    List<Leave> getLeavesByEmployee(String email);

    List<Leave> getAllLeaves();

    Leave approveLeave(Long id);

    Leave rejectLeave(Long id);
}

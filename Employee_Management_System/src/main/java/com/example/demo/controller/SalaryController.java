package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Salary;
import com.example.demo.dto.SalaryRequest;
import com.example.demo.entity.Employee;
import com.example.demo.service.SalaryService;
import com.example.demo.service.EmployeeService;


@RestController
@RequestMapping("/salary")
@CrossOrigin(origins = "http://localhost:3000")
public class SalaryController {

    @Autowired
    private SalaryService salaryService;

    @Autowired
    private EmployeeService employeeService;

    @PostMapping("/add")
    public Salary addSalary(@RequestBody SalaryRequest request) {
        Employee employee = employeeService.getEmployeeById(request.getEmployeeId());

        Salary salary = new Salary();
        salary.setEmployee(employee);
        salary.setBasic(request.getBasic());
        salary.setHra(request.getHra());
        salary.setAllowances(request.getAllowances());
        salary.setPayDate(request.getPayDate());

        return salaryService.addSalary(salary);
    }

    @GetMapping("/employee")
    public Salary getSalary(@RequestParam String email) {
        return salaryService.getSalaryByEmail(email);
    }
    
    @GetMapping("/all")
    public List<Salary> getAllSalaries() {
        return salaryService.getAllSalaries();
    }
}

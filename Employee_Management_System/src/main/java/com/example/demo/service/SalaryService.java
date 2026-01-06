package com.example.demo.service;

import java.util.List;

import com.example.demo.entity.Salary;

public interface SalaryService {
    Salary addSalary(Salary salary);
    Salary getSalaryByEmail(String email);
    List<Salary> getAllSalaries();
}

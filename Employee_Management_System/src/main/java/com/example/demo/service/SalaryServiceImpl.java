package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.Salary;
import com.example.demo.entity.Employee;
import com.example.demo.repository.SalaryRepository;

@Service
public class SalaryServiceImpl implements SalaryService {

    @Autowired
    private SalaryRepository salaryRepository;

    @Autowired
    private EmployeeService employeeService;

    @Override
    public Salary addSalary(Salary salary) {
        Employee employee = employeeService.getEmployeeById(salary.getEmployee().getId());
        salary.setEmployee(employee);
        double total = salary.getBasic() + salary.getHra() + salary.getAllowances();
        salary.setTotal(total);
        return salaryRepository.save(salary);
    }

    @Override
    public Salary getSalaryByEmail(String email) {
        Employee employee = employeeService.getEmployeeByEmail(email);
        return salaryRepository.findByEmployeeId(employee.getId())
                .orElseThrow(() -> new RuntimeException("Salary not found"));
    }
    
    @Override
    public List<Salary> getAllSalaries() {
        return salaryRepository.findAll();
    }

}

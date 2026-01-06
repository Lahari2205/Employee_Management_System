package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.entity.Salary;
import com.example.demo.entity.Employee;
import java.util.Optional;

public interface SalaryRepository extends JpaRepository<Salary, Long> {
    Optional<Salary> findByEmployee(Employee employee);
    Optional<Salary> findByEmployeeEmail(String email);
    Optional<Salary> findByEmployeeId(Long employeeId); 
    void deleteByEmployee(Employee employee);

}

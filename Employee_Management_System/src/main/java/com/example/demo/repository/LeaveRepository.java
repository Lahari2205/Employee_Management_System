package com.example.demo.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.entity.Leave;
import com.example.demo.entity.Employee;

public interface LeaveRepository extends JpaRepository<Leave, Long> {
    List<Leave> findByEmployee(Employee employee);
    List<Leave> findByEmployeeEmail(String email);
    void deleteByEmployee(Employee employee);

}

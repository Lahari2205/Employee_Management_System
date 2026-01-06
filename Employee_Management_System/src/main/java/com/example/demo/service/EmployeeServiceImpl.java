package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.entity.Employee;
import com.example.demo.entity.User;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.*;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private SalaryRepository salaryRepository;
    
    @Autowired
    private LeaveRepository leaveRepository;
    
    @Autowired
    private UserRepository userRepository;

   
    @Override
    public Employee addEmployee(Employee employee) {

        User user = employee.getUser();
        if (user == null) {
            user = new User();
        }

        if (user.getPassword() == null || user.getPassword().isEmpty()) {
            throw new RuntimeException("Password is required");
        }

        user.setEmail(employee.getEmail());
        user.setRole("ROLE_EMPLOYEE"); 

        userRepository.save(user);
        employee.setUser(user);

        employee.setRole("EMPLOYEE");

        return employeeRepository.save(employee);
    }

    @Override
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll(); 
    }

    @Override
    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    @Override
    public Employee updateEmployee(Long id, Employee updatedEmployee) {
        Employee existing = getEmployeeById(id);
        existing.setName(updatedEmployee.getName());
        existing.setPhoneNumber(updatedEmployee.getPhoneNumber());
        existing.setGender(updatedEmployee.getGender());
        existing.setAge(updatedEmployee.getAge());
        existing.setDepartment(updatedEmployee.getDepartment());
        existing.setManager(updatedEmployee.getManager());
        existing.setSalary(updatedEmployee.getSalary());
        return employeeRepository.save(existing);
    }

    @Override
    @Transactional
    public void deleteEmployee(Long id) {
    	Employee employee = getEmployeeById(id);

        salaryRepository.deleteByEmployee(employee);

        leaveRepository.deleteByEmployee(employee);
        employeeRepository.delete(employee);
    }

    @Override
    public Employee getEmployeeByEmail(String email) {
        return employeeRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }
}

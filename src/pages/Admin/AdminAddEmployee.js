import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import { addEmployee } from "../../api/api";
import {
  isValidEmail,
  isValidPassword,
  isValidPhone,
} from "../../utils/validation";

export default function AdminAddEmployee({ logout }) {
  const links = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Employees", path: "/admin/employees" },
    { name: "Add Employee", path: "/admin/add-employee" },
    { name: "Leaves", path: "/admin/leaves" },
    { name: "Add Salary", path: "/admin/salary/add" },
    { name: "Salary", path: "/admin/salary/view" },
  ];

  const initialState = {
    name: "",
    email: "",
    phoneNumber: "",
    gender: "",
    age: "",
    department: "",
    manager: "",
    salary: "",
    role: "ROLE_EMPLOYEE",
    password: "",
  };

  const [formData, setFormData] = useState(initialState);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Name is required");
      return;
    }

    if (!isValidEmail(formData.email)) {
      alert("Email must be a valid @gmail.com address");
      return;
    }

    if (!isValidPhone(formData.phoneNumber)) {
      alert("Phone number must contain exactly 10 digits");
      return;
    }

    if (!formData.gender) {
      alert("Please select gender");
      return;
    }

    if (!formData.age || formData.age <= 0) {
      alert("Please enter a valid age");
      return;
    }

    if (!formData.department.trim()) {
      alert("Department is required");
      return;
    }

    if (!formData.manager.trim()) {
      alert("Manager name is required");
      return;
    }

    if (!formData.salary || formData.salary <= 0) {
      alert("Please enter a valid salary");
      return;
    }

    if (!isValidPassword(formData.password)) {
      alert(
        "Password must be at least 8 characters and include:\n" +
          "• Uppercase letter\n" +
          "• Lowercase letter\n" +
          "• Number\n" +
          "• Special character"
      );
      return;
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      gender: formData.gender,
      age: formData.age,
      department: formData.department,
      manager: formData.manager,
      salary: formData.salary,
      role: formData.role,
      user: {
        password: formData.password,
      },
    };

    try {
      await addEmployee(payload);
      alert("Employee added successfully");
      setFormData(initialState);
    } catch (err) {
      alert("Failed to add employee");
    }
  };

  return (
    <>
      <Header logout={logout} />

      <div className="container">
        <Sidebar links={links} />

        <div className="main">
          <h1>Add Employee</h1>

          <form className="form-card" onSubmit={handleSubmit}>
            <label>Name</label>
            <input
              placeholder="Enter employee name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />

            <label>Email</label>
            <input
              type="email"
              placeholder="Enter employee email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />

            <label>Phone Number</label>
            <input
              placeholder="Enter phone number"
              maxLength="10"
              value={formData.phoneNumber}
              onChange={(e) => {
                if (/^\d*$/.test(e.target.value)) {
                  setFormData({
                    ...formData,
                    phoneNumber: e.target.value,
                  });
                }
              }}
              required
            />

            <label>Gender</label>
            <select
              value={formData.gender}
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value })
              }
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <label>Age</label>
            <input
              type="number"
              placeholder="Enter age"
              value={formData.age}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  age: e.target.value,
                })
              }
              required
            />

            <label>Department</label>
            <input
              placeholder="Enter department"
              value={formData.department}
              onChange={(e) =>
                setFormData({ ...formData, department: e.target.value })
              }
              required
            />

            <label>Manager</label>
            <input
              placeholder="Enter manager"
              value={formData.manager}
              onChange={(e) =>
                setFormData({ ...formData, manager: e.target.value })
              }
              required
            />

            <label>Salary</label>
            <input
              type="number"
              placeholder="Enter salary"
              value={formData.salary}
              onChange={(e) =>
                setFormData({ ...formData, salary: e.target.value })
              }
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Create login password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />

            <button className="primary" type="submit">
              Add Employee
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

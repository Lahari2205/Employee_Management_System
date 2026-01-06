import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { getAllEmployees, addSalary } from "../../api/api";
import Header from "../../components/Header";

export default function AdminSalary({ logout }) {
  const [employees, setEmployees] = useState([]);

  const initialState = {
    employeeId: "",
    basic: "",
    hra: "",
    allowances: "",
    total: "",
    payDate: ""
  };

  const [salaryData, setSalaryData] = useState(initialState);

  useEffect(() => {
    getAllEmployees().then(res => setEmployees(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addSalary(salaryData);
      alert("Salary added successfully");
      setSalaryData(initialState);

    } catch (err) {
      alert("Failed to add salary");
    }
  };

  return (
    <>
      <Header logout={logout} />

      <div className="container">
        <Sidebar
          links={[
            { name: "Dashboard", path: "/admin/dashboard" },
            { name: "Employees", path: "/admin/employees" },
            { name: "Add Employee", path: "/admin/add-employee" },
            { name: "Leaves", path: "/admin/leaves" },
            { name: "Add Salary", path: "/admin/salary/add" },
            { name: "Salary", path: "/admin/salary/view" }
          ]}
        />

        <div className="main">
          <h2>Add Salary</h2>

          <form onSubmit={handleSubmit} className="form-card">

            <label>Employee</label>
            <select
              value={salaryData.employeeId}
              onChange={e =>
                setSalaryData({ ...salaryData, employeeId: e.target.value })
              }
              required
            >
              <option value="">Select Employee</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.email})
                </option>
              ))}
            </select>

            <label>Basic</label>
            <input
              type="number"
              placeholder="Enter basic salary"
              value={salaryData.basic}
              onChange={e =>
                setSalaryData({ ...salaryData, basic: e.target.value })
              }
              required
            />

            <label>HRA</label>
            <input
              type="number"
              placeholder="Enter HRA"
              value={salaryData.hra}
              onChange={e =>
                setSalaryData({ ...salaryData, hra: e.target.value })
              }
              required
            />

            <label>Allowances</label>
            <input
              type="number"
              placeholder="Enter allowances"
              value={salaryData.allowances}
              onChange={e =>
                setSalaryData({ ...salaryData, allowances: e.target.value })
              }
              required
            />

            <label>Total</label>
            <input
              type="number"
              placeholder="Total salary"
              value={salaryData.total}
              onChange={e =>
                setSalaryData({ ...salaryData, total: e.target.value })
              }
              required
            />

            <label>Pay Date</label>
            <input
              type="date"
              value={salaryData.payDate}
              onChange={e =>
                setSalaryData({ ...salaryData, payDate: e.target.value })
              }
              required
            />

            <button className="primary">Add Salary</button>
          </form>
        </div>
      </div>
    </>
  );
}

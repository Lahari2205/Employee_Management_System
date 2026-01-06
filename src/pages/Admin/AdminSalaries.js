import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { getAllSalaries } from "../../api/api";
import Header from "../../components/Header";
export default function AdminSalaries({logout}) {
  const [salaries, setSalaries] = useState([]);

  const links = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Employees", path: "/admin/employees" },
    { name: "Add Employee", path: "/admin/add-employee" },
    { name: "Leaves", path: "/admin/leaves" },
    { name: "Add Salary", path: "/admin/salary/add" },
    { name: "Salary", path: "/admin/salary/view" },
  ];

  useEffect(() => {
    getAllSalaries().then(res => setSalaries(res.data));
  }, []);

  return (
        <>
        <Header logout={logout} />
    <div className="container">
      <Sidebar links={links} />
      <div className="main">
        <h2>Salary History</h2>

        <table className="table">
          <thead>
            <tr>
                <th>Emp ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Basic</th>
              <th>HRA</th>
              <th>Allowances</th>
              <th>Total</th>
              <th>Pay Date</th>
            </tr>
          </thead>
          <tbody>
            {salaries.map(s => (
              <tr key={s.id}>
                <td>{s.employee.id}</td>
                <td>{s.employee.name}</td>
                <td>{s.employee.email}</td>
                <td>{s.basic}</td>
                <td>{s.hra}</td>
                <td>{s.allowances}</td>
                <td>{s.total}</td>
                <td>{s.payDate}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
    </>
  );
}

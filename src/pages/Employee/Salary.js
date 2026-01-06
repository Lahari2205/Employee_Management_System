import { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
export default function EmployeeSalary({logout}) {
  const user = JSON.parse(localStorage.getItem("user"));
  const links = [
    { name: "My Profile", path: "/employee/profile" },
    { name: "Leave", path: "/employee/leave" },
    { name: "Salary", path: "/employee/salary" },
  ];

  const [salary, setSalary] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/salary/employee?email=${user.email}`)
      .then(res => res.json())
      .then(data => setSalary(data))
      .catch(err => console.error(err));
  }, []);

  if (!salary) return (
    <div className="container">
      <Sidebar links={links} />
      <div className="main">
        <h1>Salary Details</h1>
        <p>Loading...</p>
      </div>
    </div>
  );

  return (
        <>
        <Header logout={logout} />
    <div className="container">
      <Sidebar links={links} />
      <div className="main">
        <h2>Salary History</h2>
        <table>
          <thead>
            <tr>
              
              <th>Basic</th>
              <th>HRA</th>
              <th>Allowances</th>
              <th>Total</th>
              <th>Pay Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              
              <td>{salary.basic}</td>
              <td>{salary.hra}</td>
              <td>{salary.allowances}</td>
              <td>{salary.total}</td>
              <td>{salary.payDate}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </>
  );
}

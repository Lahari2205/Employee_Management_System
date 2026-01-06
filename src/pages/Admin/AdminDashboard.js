import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { getAllEmployees, getAllLeaves } from "../../api/api";
import Header from "../../components/Header";
export default function AdminDashboard({logout}) {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [leaves, setLeaves] = useState([]);

  const links = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Employees", path: "/admin/employees" },
    { name: "Add Employee", path: "/admin/add-employee" },
    { name: "Leaves", path: "/admin/leaves" },
    { name: "Add Salary", path: "/admin/salary/add" },
    { name: "Salary", path: "/admin/salary/view" }
  ];

  const fetchData = async () => {
    try {
      const empRes = await getAllEmployees();
      setTotalEmployees(empRes.data.length);

      const leavesRes = await getAllLeaves();
      setLeaves(Array.isArray(leavesRes.data) ? leavesRes.data : []);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalApplied = leaves.length;
  const totalApproved = leaves.filter(l => l.status === "APPROVED").length;
  const totalRejected = leaves.filter(l => l.status === "REJECTED").length;
  const totalPending = leaves.filter(l => l.status === "PENDING").length;

  return (
    <>
    <Header logout={logout} />
    <div className="container">
      <Sidebar links={links} />
      <div className="main">
        <h2>Dashboard</h2>
        <div className="card-container">
          <div className="card">
            <h3>Total Employees</h3>
            <p>{totalEmployees}</p>
          </div>
          </div>
          <h2>Leave Details</h2>
          <div className="card-container">
          <div className="card">
            <h3>Leaves Applied</h3>
            <p>{totalApplied}</p>
          </div>
          <div className="card">
            <h3>Leaves Approved</h3>
            <p>{totalApproved}</p>
          </div>
          <div className="card">
            <h3>Leaves Rejected</h3>
            <p>{totalRejected}</p>
          </div>
          <div className="card">
            <h3>Leaves Pending</h3>
            <p>{totalPending}</p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

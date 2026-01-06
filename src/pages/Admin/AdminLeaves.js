import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { getAllLeaves, approveLeave, rejectLeave } from "../../api/api";
import Header from "../../components/Header";
export default function AdminLeaves({logout}) {
  const [leaves, setLeaves] = useState([]);

  const links = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Employees", path: "/admin/employees" },
    { name: "Add Employee", path: "/admin/add-employee" },
    { name: "Leaves", path: "/admin/leaves" },
    { name: "Add Salary", path: "/admin/salary/add" },
    { name: "Salary", path: "/admin/salary/view" }
  ];

  const fetchLeaves = async () => {
    try {
      const res = await getAllLeaves();
      setLeaves(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch leaves:", err);
      setLeaves([]);
    }
  };

useEffect(() => {
  getAllLeaves()
    .then(res => setLeaves(Array.isArray(res.data) ? res.data : []))
    .catch(err => console.error("Failed to fetch leaves:", err));
}, []);


  const handleApprove = async (id) => {
    try {
      await approveLeave(id);
      fetchLeaves(); 
    } catch (err) {
      console.error("Failed to approve leave:", err);
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectLeave(id);
      fetchLeaves(); 
    } catch (err) {
      console.error("Failed to reject leave:", err);
    }
  };

  return (
        <>
        <Header logout={logout} />
    <div className="container">
      <Sidebar links={links} />
      <div className="main">
        <h2>Manage Leaves</h2>

        <table>
          <thead>
            <tr>
              <th>Emp ID</th>
              <th>Email</th>
              <th>Name</th>
              <th>Type</th>
              <th>Start</th>
              <th>End</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length === 0 ? (
              <tr>
                <td colSpan="8">No leave requests found</td>
              </tr>
            ) : (
              leaves.map((leave) => (
                <tr key={leave.id}>
                  <td>{leave.employee.id}</td>
                  <td>{leave.employee?.email}</td>
                  <td>{leave.employee?.name}</td>
                  <td>{leave.type}</td>
                  <td>{leave.startDate}</td>
                  <td>{leave.endDate}</td>
                  <td>{leave.reason}</td>
                  <td>{leave.status}</td>
                  <td>
                    {leave.status === "PENDING" && (
                      <>
                        <button
                          className="primary"
                          onClick={() => handleApprove(leave.id)}
                        >
                          Approve
                        </button>
                        <button
                          className="danger"
                          onClick={() => handleReject(leave.id)}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {leave.status !== "PENDING" && <span>—</span>}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
    </>
  );
}

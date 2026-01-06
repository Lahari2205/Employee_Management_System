import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { applyLeave, getMyLeaves } from "../../api/api";
import axios from "axios";
import Header from "../../components/Header";
export default function EmployeeLeave({logout}) {

  const user = JSON.parse(localStorage.getItem("user"));

  const links = [
    { name: "My Profile", path: "/employee/profile" },
    { name: "Leave", path: "/employee/leave" },
    { name: "Salary", path: "/employee/salary" },
  ];

  const [leaveData, setLeaveData] = useState({
    type: "",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const [leaves, setLeaves] = useState([]);

  const fetchLeaves = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/leave/employee?email=${user.email}`); 
      setLeaves(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch leaves:", err);
      setLeaves([]);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!leaveData.type || !leaveData.startDate || !leaveData.endDate || !leaveData.reason) {
      alert("Please fill all fields");
      return;
    }

    try {
      await applyLeave({ ...leaveData, employeeEmail: user.email });

      alert("Leave applied successfully!");
      setLeaveData({ type: "", startDate: "", endDate: "", reason: "" });
      fetchLeaves(); 
    } catch (err) {
      console.error("Error applying leave:", err);
      alert("Failed to apply leave");
    }
  };

  return (
        <>
        <Header logout={logout} />
    <div className="container">
      <Sidebar links={links} />
      <div className="main">
        <h2>Apply Leave</h2>

        <form onSubmit={handleSubmit} className="form-card">
          <label>Leave Type</label>
          <select
            value={leaveData.type}
            onChange={(e) => setLeaveData({ ...leaveData, type: e.target.value })}
            required
          >
            <option value="">Select</option>
            <option value="SICK">Sick</option>
            <option value="CASUAL">Casual</option>
            <option value="ANNUAL">Annual</option>
          </select>

          <label>Start Date</label>
          <input
            type="date"
            value={leaveData.startDate}
            onChange={(e) => setLeaveData({ ...leaveData, startDate: e.target.value })}
            required
          />

          <label>End Date</label>
          <input
            type="date"
            value={leaveData.endDate}
            onChange={(e) => setLeaveData({ ...leaveData, endDate: e.target.value })}
            required
          />

          <label>Reason</label>
          <input
            type="text"
            value={leaveData.reason}
            placeholder="Enter reason"
            onChange={(e) => setLeaveData({ ...leaveData, reason: e.target.value })}
            required
          />

          <button className="primary" type="submit">
            Apply
          </button>
        </form>

        <h2>Leave History</h2>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Start</th>
              <th>End</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length === 0 ? (
              <tr>
                <td colSpan="5">No leave records</td>
              </tr>
            ) : (
              leaves.map((l) => (
                <tr key={l.id}>
                  <td>{l.type}</td>
                  <td>{l.startDate}</td>
                  <td>{l.endDate}</td>
                  <td>{l.reason}</td>
                  <td>{l.status}</td>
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

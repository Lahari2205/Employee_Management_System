import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";

import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminEmployees from "./pages/Admin/AdminEmployees";
import AdminLeaves from "./pages/Admin/AdminLeaves";
import AdminSalary from "./pages/Admin/AdminSalary";
import AdminAddEmployee from "./pages/Admin/AdminAddEmployee";
import AdminSalaries from "./pages/Admin/AdminSalaries";

import EmployeeProfile from "./pages/Employee/Profile";
import EmployeeLeave from "./pages/Employee/Leave";
import EmployeeSalary from "./pages/Employee/Salary";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const storedUser = JSON.parse(localStorage.getItem("user"));

  const isAdmin =
    storedUser?.role === "ROLE_ADMIN" || storedUser?.role === "ADMIN";

  const isEmployee =
    storedUser?.role === "ROLE_EMPLOYEE" || storedUser?.role === "EMPLOYEE";

  return (
    <Routes>
    
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login setUser={setUser} />} />
      <Route
        path="/admin/dashboard"
        element={isAdmin ? <AdminDashboard logout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/employees"
        element={isAdmin ? <AdminEmployees logout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/add-employee"
        element={isAdmin ? <AdminAddEmployee logout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/leaves"
        element={isAdmin ? <AdminLeaves logout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/salary/add"
        element={isAdmin ? <AdminSalary logout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/salary/view"
        element={isAdmin ? <AdminSalaries logout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route
        path="/employee/profile"
        element={isEmployee ? <EmployeeProfile logout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route
        path="/employee/leave"
        element={isEmployee ? <EmployeeLeave logout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route
        path="/employee/salary"
        element={isEmployee ? <EmployeeSalary logout={handleLogout} /> : <Navigate to="/login" />}
      />
      <Route
        path="*"
        element={<h1 style={{ textAlign: "center", marginTop: "50px" }}>404 Page Not Found</h1>}
      />
    </Routes>
  );
}

export default App;

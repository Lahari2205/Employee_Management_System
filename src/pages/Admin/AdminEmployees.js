import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { getAllEmployees, updateEmployee, deleteEmployee } from "../../api/api";
import Header from "../../components/Header";
export default function AdminEmployees({logout}) {

  const [employees, setEmployees] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(null);

  const links = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Employees", path: "/admin/employees" },
    { name: "Add Employee", path: "/admin/add-employee" },
    { name: "Leaves", path: "/admin/leaves" },
    { name: "Add Salary", path: "/admin/salary/add" },
    { name: "Salary", path: "/admin/salary/view" }
  ];

  const fetchEmployees = () => {
    getAllEmployees().then(res => setEmployees(res.data));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleEdit = (emp) => {
    setEditingId(emp.id);
    setFormData(emp);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    updateEmployee(editingId, formData).then(() => {
      fetchEmployees();
      setEditingId(null);
      setFormData(null);
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete employee?")) {
      deleteEmployee(id).then(fetchEmployees);
    }
  };

  return (
        <>
        <Header logout={logout} />
    <div className="container">
      <Sidebar links={links} />
      <div className="main">
        <h1>Employees</h1>

        {editingId && (
          <form className="form-card" onSubmit={handleUpdate}>
            <h3>Edit Employee</h3>

            <label>Name</label>
            <input value={formData.name}
              onChange={e=>setFormData({...formData, name:e.target.value})}
              required
            />

            <label>Phone Number</label>
            <input value={formData.phoneNumber}
              onChange={e=>setFormData({...formData, phoneNumber:e.target.value})}
            />

            <label>Gender</label>
            <select value={formData.gender}
              onChange={e=>setFormData({...formData, gender:e.target.value})}>
              <option>Male</option>
              <option>Female</option>
            </select>

            <label>Age</label>
            <input
             type="number"
              value={formData.age || ""}
              onChange={e => setFormData({...formData, age: parseInt(e.target.value)})}
            />

            <label>Department</label>
            <input
             type="text"
             value={formData.department || ""}
             onChange={e => setFormData({...formData, department: e.target.value})}
             />

            <label>Manager</label>
            <input
              type="text"
              value={formData.manager || ""}
              onChange={e => setFormData({...formData, manager: e.target.value})}
            />

            <label>Salary</label>
            <input type="number"
              value={formData.salary}
              onChange={e=>setFormData({...formData, salary:e.target.value})}
            />

            <button className="primary">Update</button>
            <button type="button" className="danger"
              onClick={()=>{ setEditingId(null); setFormData(null); }}>
              Cancel
            </button>
          </form>
        )}

        <table>
          <thead>
            <tr>
              <th>Emp ID</th><th>Name</th><th>Email</th><th>Phone Number</th><th>Department</th>
              <th>Manager</th><th>Salary</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phoneNumber}</td>
                <td>{emp.department}</td>
                <td>{emp.manager}</td>
                <td>{emp.salary}</td>
                <td>
                  <button className="primary" onClick={()=>handleEdit(emp)}>Edit</button>
                  <button className="danger" onClick={()=>handleDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
    </>
  );
}

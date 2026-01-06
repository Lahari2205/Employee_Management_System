import { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import { updateEmployee } from "../../api/api";
import { isValidPhone } from "../../utils/validation";
import "../../styles/style.css";

export default function EmployeeProfile({ logout }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const links = [
    { name: "My Profile", path: "/employee/profile" },
    { name: "Leave", path: "/employee/leave" },
    { name: "Salary", path: "/employee/salary" },
  ];

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    phoneNumber: "",
    gender: "",
    age: "",
    department: "",
    manager: "",
  });

  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:8080/admin/profile?email=${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        setEmployee(data);

        const storedUser = JSON.parse(localStorage.getItem("user"));
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...storedUser,
            name: data.name,
          })
        );
      })
      .catch((err) => console.error(err));
  }, [user.email]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!employee.name || employee.name.trim().length < 3) {
      alert("Name must be at least 3 characters");
      return;
    }

    if (!isValidPhone(employee.phoneNumber)) {
      alert("Phone number must contain exactly 10 digits");
      return;
    }

    if (!employee.gender) {
      alert("Please select gender");
      return;
    }

    if (!employee.age || employee.age <= 0) {
      alert("Please enter a valid age");
      return;
    }

    if (!employee.dateOfBirth) {
      alert("Date of birth is required");
      return;
    }

    const dob = new Date(employee.dateOfBirth);
    if (dob > new Date()) {
      alert("Date of birth cannot be in the future");
      return;
    }

    try {
      await updateEmployee(employee.id, employee);
      alert("Profile updated successfully!");
      setEditing(false);
    } catch (err) {
      console.error(err);
      alert("Error updating profile.");
    }
  };

  return (
    <>
      <Header logout={logout} />

      <div className="container">
        <Sidebar links={links} />

        <div className="main">
          <h2>My Profile</h2>

          {!editing && (
            <div className="card">
              <p><strong>Emp Id:</strong> {employee.id}</p>
              <p><strong>Name:</strong> {employee.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {employee.phoneNumber}</p>
              <p><strong>Gender:</strong> {employee.gender}</p>
              <p><strong>Age:</strong> {employee.age}</p>
              <p><strong>Department:</strong> {employee.department}</p>
              <p><strong>Manager:</strong> {employee.manager}</p>

              <button className="primary" onClick={() => setEditing(true)}>
                Edit Profile
              </button>
            </div>
          )}

          {editing && (
            <form className="form-card" onSubmit={handleSubmit}>
              <h3>Edit Profile</h3>

              <label>Name</label>
              <input
                type="text"
                value={employee.name}
                onChange={(e) =>
                  setEmployee({ ...employee, name: e.target.value })
                }
                required
              />

              <label>Phone Number</label>
              <input
                type="text"
                maxLength="10"
                value={employee.phoneNumber}
                onChange={(e) => {
                  if (/^\d*$/.test(e.target.value)) {
                    setEmployee({
                      ...employee,
                      phoneNumber: e.target.value,
                    });
                  }
                }}
                required
              />

              <label>Gender</label>
              <select
                value={employee.gender}
                onChange={(e) =>
                  setEmployee({ ...employee, gender: e.target.value })
                }
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

              <label>Age</label>
              <input
                type="number"
                value={employee.age}
                onChange={(e) =>
                  setEmployee({ ...employee, age: e.target.value })
                }
                required
              />

              <button className="primary" type="submit">
                Save
              </button>

              <button
                type="button"
                className="danger"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

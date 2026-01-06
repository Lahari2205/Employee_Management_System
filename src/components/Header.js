import { useNavigate } from "react-router-dom";

export default function Header({ logout }) {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    if (logout) logout();
    navigate("/login");
  };

const welcomeText =
  user?.role === "ROLE_ADMIN" || user?.role === "ADMIN"
    ? "Admin"
    : user?.name || "Employee";

  return (
    <div style={headerStyle}>
      <div style={logoStyle}>Employee Management System</div>

      <div style={welcomeStyle}>
        Welcome, {welcomeText}
      </div>

      <button style={logoutStyle} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

const headerStyle = {
  height: "60px",
  backgroundColor: "#0f9d8a",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 20px",
  color: "white",
};

const logoStyle = {
  fontSize: "18px",
  fontWeight: "bold",
  
};

const welcomeStyle = {
  fontSize: "18px",
  fontWeight: "500",
};

const logoutStyle = {
  backgroundColor: "#2e7d6b",
  border: "none",
  color: "white",
  padding: "8px 16px",
  cursor: "pointer",
  borderRadius: "4px",
};

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { isValidEmail, isValidPassword } from "../utils/validation";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

  if (!isValidEmail(email)) {
    alert("Email must be a valid @gmail.com address");
    return;
  }

  if (!isValidPassword(password)) {
    alert(
      "Password must be at least 8 characters and include uppercase, lowercase, number, and special character"
    );
    return;
  }

    try {
      const res = await loginUser(email, password);

      localStorage.setItem("user", JSON.stringify(res.data));
      setUser(res.data);

      if (res.data.role === "ROLE_ADMIN" || res.data.role === "ADMIN") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/employee/profile", { replace: true });
      }
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleLogin} style={formStyle}>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <div style={passwordWrapper}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={passwordInput}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            style={eyeIcon}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit" className="primary" style={buttonStyle}>
          Login
        </button>
      </form>
    </div>
  );
}

const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
};

const formStyle = {
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
  width: "350px",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "4px",
  border: "1px solid #ccc",
  boxSizing: "border-box",
};

const passwordWrapper = {
  position: "relative",
  marginBottom: "15px",
};

const passwordInput = {
  width: "100%",
  padding: "10px",
  paddingRight: "40px", 
  borderRadius: "4px",
  border: "1px solid #ccc",
  boxSizing: "border-box", 
};

const eyeIcon = {
  position: "absolute",
  right: "12px",
  top: "50%",
  transform: "translateY(-50%)",
  cursor: "pointer",
  color: "#555",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  cursor: "pointer",
};

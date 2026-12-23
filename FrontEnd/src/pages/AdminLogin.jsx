import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Login.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const adminLogin = async () => {
    try {
      const response = await API.post("/admin/login", {
        username,
        password,
      });

      if (response.data.success) {
        alert("Welcome Admin!");
        navigate("/admin/dashboard");
      } else {
        alert("Invalid username or password.");
      }
    } catch (error) {
      console.error(error);
      alert("Login failed.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h1>🏔 Trek Recommendation</h1>

        <h2>Admin Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={adminLogin}>
          Login as Admin
        </button>

      </div>
    </div>
  );
}

export default AdminLogin;
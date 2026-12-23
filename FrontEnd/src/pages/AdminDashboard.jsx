import { useNavigate } from "react-router-dom";
import "../styles/Admin.css";

function AdminDashboard() {

  const navigate = useNavigate();

  return (

    <div className="admin-container">

      <h1>🏔 Admin Dashboard</h1>

      <div className="dashboard-grid">

        <div
          className="card"
          onClick={() => navigate("/admin/add-trek")}
        >
          <h2>➕</h2>
          <h3>Add Trek</h3>
        </div>

        <div
          className="card"
          onClick={() => navigate("/admin/manage-treks")}
        >
          <h2>📋</h2>
          <h3>Manage Treks</h3>
        </div>

        <div
          className="card"
          onClick={() => navigate("/admin/users")}
        >
          <h2>👥</h2>
          <h3>Manage Users</h3>
        </div>

        <div
          className="card"
          onClick={() => navigate("/")}
        >
          <h2>🚪</h2>
          <h3>Logout</h3>
        </div>

      </div>

    </div>

  );

}

export default AdminDashboard;
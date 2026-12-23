import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Admin.css";

function ManageTreks() {

  const [treks, setTreks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadTreks();
  }, []);

  const loadTreks = async () => {
    try {
      const response = await API.get("/admin/treks");
      setTreks(response.data);
    } catch (error) {
      console.error(error);
      alert("Unable to load treks.");
    }
  };

  const deleteTrek = async (id) => {

    if (!window.confirm("Delete this trek?")) return;

    try {

      await API.delete(`/admin/delete-trek/${id}`);

      alert("Trek Deleted");

      loadTreks();

    } catch (error) {

      console.error(error);

      alert("Unable to delete trek.");

    }

  };

  return (
    <div className="admin-container">

      <h1>Manage Treks</h1>

      <table className="trek-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Trek Name</th>
            <th>Difficulty</th>
            <th>Duration</th>
            <th>Cost</th>
            <th>District</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {treks.map((trek) => (

            <tr key={trek.id}>

              <td>{trek.id}</td>
              <td>{trek.trek_name}</td>
              <td>{trek.difficulty}</td>
              <td>{trek.duration} Days</td>
              <td>Rs. {trek.cost}</td>
              <td>{trek.district}</td>

              <td>

                <button
                  onClick={() => navigate(`/admin/edit-trek/${trek.id}`)}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTrek(trek.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );

}

export default ManageTreks;
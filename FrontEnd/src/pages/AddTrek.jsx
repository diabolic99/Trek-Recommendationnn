import { useState } from "react";
import API from "../services/api";
import "../styles/Admin.css";

function AddTrek() {
  const [trek, setTrek] = useState({
    trek_name: "",
    difficulty: "Easy",
    duration: "",
    max_altitude: "",
    cost: "",
    season: "Spring",
    district: "",
  });

  const handleChange = (e) => {
    setTrek({
      ...trek,
      [e.target.name]: e.target.value,
    });
  };

  const addTrek = async () => {
    try {
      const response = await API.post("/admin/add-trek", trek);

      alert(response.data.message);

      setTrek({
        trek_name: "",
        difficulty: "Easy",
        duration: "",
        max_altitude: "",
        cost: "",
        season: "Spring",
        district: "",
      });

    } catch (error) {
      console.error(error);
      alert("Unable to add trek.");
    }
  };

  return (
    <div className="admin-container">

      <h1>Add New Trek</h1>

      <div className="search-panel">

        <input
          name="trek_name"
          placeholder="Trek Name"
          value={trek.trek_name}
          onChange={handleChange}
        />

        <select
          name="difficulty"
          value={trek.difficulty}
          onChange={handleChange}
        >
          <option>Easy</option>
          <option>Moderate</option>
          <option>Hard</option>
        </select>

        <input
          name="duration"
          type="number"
          placeholder="Duration"
          value={trek.duration}
          onChange={handleChange}
        />

        <input
          name="max_altitude"
          type="number"
          placeholder="Max Altitude"
          value={trek.max_altitude}
          onChange={handleChange}
        />

        <input
          name="cost"
          type="number"
          placeholder="Cost"
          value={trek.cost}
          onChange={handleChange}
        />

        <select
          name="season"
          value={trek.season}
          onChange={handleChange}
        >
          <option>Spring</option>
          <option>Summer</option>
          <option>Autumn</option>
          <option>Winter</option>
        </select>

        <input
          name="district"
          placeholder="District"
          value={trek.district}
          onChange={handleChange}
        />

        <button onClick={addTrek}>
          Add Trek
        </button>

      </div>

    </div>
  );
}

export default AddTrek;
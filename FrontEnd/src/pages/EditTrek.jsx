import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function EditTrek() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [trek, setTrek] = useState({
    trek_name: "",
    difficulty: "",
    duration: "",
    max_altitude: "",
    cost: "",
    season: "",
    district: ""
  });

  useEffect(() => {
    loadTrek();
  }, []);

  const loadTrek = async () => {
    try {
      const response = await API.get(`/trek/${id}`);
      setTrek(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateTrek = async () => {
    try {
      await API.put(`/admin/update-trek/${id}`, trek);

      alert("Trek Updated Successfully");

      navigate("/admin/manage-treks");

    } catch (error) {
      console.error(error);
      alert("Unable to update trek");
    }
  };

  return (

    <div className="container">

      <h1>Edit Trek</h1>

      <input
        value={trek.trek_name}
        onChange={(e)=>setTrek({...trek,trek_name:e.target.value})}
        placeholder="Trek Name"
      />

      <input
        value={trek.duration}
        onChange={(e)=>setTrek({...trek,duration:e.target.value})}
        placeholder="Duration"
      />

      <input
        value={trek.max_altitude}
        onChange={(e)=>setTrek({...trek,max_altitude:e.target.value})}
        placeholder="Altitude"
      />

      <input
        value={trek.cost}
        onChange={(e)=>setTrek({...trek,cost:e.target.value})}
        placeholder="Cost"
      />

      <input
        value={trek.difficulty}
        onChange={(e)=>setTrek({...trek,difficulty:e.target.value})}
        placeholder="Difficulty"
      />

      <input
        value={trek.season}
        onChange={(e)=>setTrek({...trek,season:e.target.value})}
        placeholder="Season"
      />

      <input
        value={trek.district}
        onChange={(e)=>setTrek({...trek,district:e.target.value})}
        placeholder="District"
      />

      <button onClick={updateTrek}>
        Save Changes
      </button>

    </div>

  );

}

export default EditTrek;
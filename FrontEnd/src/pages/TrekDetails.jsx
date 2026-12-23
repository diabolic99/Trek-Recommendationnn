import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function TrekDetails() {
  const { id } = useParams();

  const [trek, setTrek] = useState(null);

  useEffect(() => {
    const fetchTrek = async () => {
      try {
        const response = await API.get(`/trek/${id}`);
        setTrek(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTrek();
  }, [id]);

  if (!trek) {
    return <h2 style={{ padding: "40px" }}>Loading...</h2>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>{trek.trek_name}</h1>

      <p><strong>Difficulty:</strong> {trek.difficulty}</p>

      <p><strong>Duration:</strong> {trek.duration} Days</p>

      <p><strong>Maximum Altitude:</strong> {trek.max_altitude} m</p>

      <p><strong>Cost:</strong> Rs. {trek.cost}</p>

      <p><strong>Season:</strong> {trek.season}</p>

      <p><strong>District:</strong> {trek.district}</p>
    </div>
  );
}

export default TrekDetails;
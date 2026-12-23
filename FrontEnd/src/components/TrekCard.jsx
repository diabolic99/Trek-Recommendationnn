import "../styles/TrekCard.css";
import { Link } from "react-router-dom";

function TrekCard({ trek }) {
  return (
    <div className="trek-card">

      <h3>🏔 {trek.trek_name}</h3>

      <p><strong>Difficulty:</strong> {trek.difficulty}</p>

      <p><strong>Duration:</strong> {trek.duration} Days</p>

      <p><strong>Altitude:</strong> {trek.max_altitude} m</p>

      <p><strong>Cost:</strong> Rs. {trek.cost}</p>

      <p><strong>Season:</strong> {trek.season}</p>

      <p><strong>District:</strong> {trek.district}</p>

      <Link to={`/trek/${trek.id}`}>
        <button>View Details</button>
      </Link>

    </div>
  );
}

export default TrekCard;
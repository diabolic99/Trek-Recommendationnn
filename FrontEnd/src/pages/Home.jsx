import { useState } from "react";
import API from "../services/api";
import TrekCard from "../components/TrekCard";
import "../styles/Home.css";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

function Home() {

  const [trekName, setTrekName] = useState("");
  const [difficulty, setDifficulty] = useState("Moderate");
  const [season, setSeason] = useState("Autumn");
  const [budget, setBudget] = useState(25000);
  const [duration, setDuration] = useState(8);
  const [recommendations, setRecommendations] = useState([]);

  // Search by Trek Name
 const searchByTrek = async () => {

  console.log("Search clicked");
  console.log("Searching:", trekName);

  if (trekName.trim() === "") {
    alert("Please enter a trek name.");
    return;
  }

  try {

    const response = await API.get(
      `/recommend/${encodeURIComponent(trekName)}`
    );

    console.log("Response:", response.data);

    setRecommendations(response.data);

  } catch (error) {

    console.error("Error:", error);

  }

};

  // Search by Preferences
  const findTreks = async () => {

    try {
      const response = await API.get(
        `/preferences/${difficulty}/${season}/${budget}/${duration}`
      );

      setRecommendations(response.data);

    } catch (error) {
      console.error(error);
      alert("Unable to fetch recommendations.");
    }
  };

return (
  <>
      {/* <Navbar /> */}
    {/* <Hero /> */}

    <div className="container">

      <div className="search-panel">

        <h1>🏔 Trek Recommendation System</h1>

        <p>Find your next adventure in Nepal.</p>

        <div className="search-row">

          <input
  type="text"
  placeholder="Search Trek Name..."
  value={trekName}
  onChange={(e) => {
    console.log("Typing:", e.target.value);
    setTrekName(e.target.value);
  }}
/>

          <button onClick={searchByTrek}>
            Search
          </button>

        </div>

        <h3>OR SEARCH BY PREFERENCES</h3>

        <div className="filters">

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option>Easy</option>
            <option>Moderate</option>
            <option>Hard</option>
          </select>

          <select
            value={season}
            onChange={(e) => setSeason(e.target.value)}
          >
            <option>Spring</option>
            <option>Autumn</option>
            <option>Winter</option>
            <option>Summer</option>
          </select>

          <input
            type="number"
            placeholder="Budget (Rs.)"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
          />

          <input
            type="number"
            placeholder="Duration (Days)"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          />

        </div>

        <button className="find-btn" onClick={findTreks}>
          Find Treks
        </button>

      </div>

      <h2 style={{ marginTop: "40px" }}>
        Recommended Treks
      </h2>

      <div className="recommendation-list">

        {recommendations.length === 0 ? (

          <p>No recommendations yet.</p>

        ) : (

          recommendations.map((trek) => (

            <TrekCard
              key={trek.id}
              trek={trek}
            />

          ))

        )}

      </div>

    </div>
  </>
);
}

export default Home;
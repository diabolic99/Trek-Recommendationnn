import "../styles/Hero.css";
import heroImage from "../assets/hero.jpg";

function Hero() {
  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay">
        <h1>Explore Nepal</h1>

        <p>
          Discover the best trekking destinations with AI recommendations.
        </p>
      </div>
    </div>
  );
}

export default Hero;
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">
        🏔 TrekNepal
      </h2>

      <ul>

        <li>Home</li>

        <li>Treks</li>

        <li>About</li>

        <li>Contact</li>

      </ul>

    </nav>
  );
}

export default Navbar;
import { NavLink } from "react-router-dom";

function Navbar() {

  return (
    <nav className="navbar">
      <div className="nav-left">
        <NavLink to="/" className="nav-logo">
          <div className="nav-logo-mark">
            <span className="nav-logo-icon">✈</span>
          </div>
          <div className="nav-logo-text">
            <h1>TripNest</h1>
            <p>Your City Travel Companion</p>
          </div>
        </NavLink>
      </div>

      <div className="nav-right">
        <NavLink to="/" end className="nav-link">
          Home
        </NavLink>
        <NavLink to="/explore" className="nav-link">
          Explore
        </NavLink>
        <NavLink to="/about" className="nav-link">
          About
        </NavLink>
        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>
        <NavLink to="/wishlist" className="nav-link">
          Wishlist ❤️
        </NavLink>

      </div>

    </nav >
  );
}

export default Navbar;
import { useState } from "react";
import CityCard from "../components/CityCard";
import cities from "../data/cities";

function Home() {
  const [selectedCity, setSelectedCity] = useState(null);

  if (selectedCity) {
    // City page handled already
    return null;
  }

  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <h1>Explore Your City with TripNest</h1>
        <p className="hero-subtitle">
          Discover places to travel, stay, and experience your city like never
          before.
        </p>
        <button
          className="btn-primary hero-btn"
          onClick={() =>
            document
              .getElementById("cities-section")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          Explore Cities
        </button>
      </section>

      {/* POPULAR CITIES */}
      <section className="cities-section" id="cities-section">
        <h2 className="section-title">Popular Cities</h2>
        <div className="city-container">
          {cities.map((city) => (
            <CityCard
              key={city.id}
              city={city}
              onSelect={() => setSelectedCity(city.name)}
            />
          ))}
        </div>
      </section>

      {/* WHY TRIPNEST */}
      <section className="why-tripnest">
        <h2 className="section-title">Why TripNest?</h2>
        <div className="why-grid">
          <div>
            <h4>Curated Places</h4>
            <p>Handpicked travel and stay options for every city.</p>
          </div>
          <div>
            <h4>Simple Planning</h4>
            <p>Search, filter, and save places effortlessly.</p>
          </div>
          <div>
            <h4>Wishlist Ready</h4>
            <p>Save your favorite spots and plan later.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
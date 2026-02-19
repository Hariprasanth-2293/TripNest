import cities from "../data/cities";
import CityCard from "../components/CityCard";

function Explore() {
  return (
    <section className="explore-page">
      <div className="explore-inner">
        <header className="explore-header">
          <h1>Explore Cities</h1>
          <p>
            Pick a city to discover curated places to travel, stay, and plan
            your next trip with TripNest.
          </p>
        </header>

        <div className="city-container">
          {cities.map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Explore;
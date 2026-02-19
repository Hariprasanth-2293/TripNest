import { Link } from "react-router-dom";

function CityCard({ city }) {
  return (
    <div className="city-card">
      <img src={city.image} alt={city.name} />
      <h3 className="city-name">{city.name}</h3>

      <Link to={`/city/${city.name}`}>
        <button className="btn-primary btn-city">Explore</button>
      </Link>
    </div>
  );
}

export default CityCard;
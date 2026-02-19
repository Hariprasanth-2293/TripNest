import { useParams, useNavigate } from "react-router-dom";
import places from "../data/places";

function PlaceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const place = places.find((p) => p.id === Number(id));

  if (!place) {
    return (
      <section className="place-details-page">
        <div className="place-details-inner">
          <button
            type="button"
            className="back-button"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
          <div className="place-details-card">
            <p>Place not found.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="place-details-page">
      <div className="place-details-inner">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <div className="place-details-card">
          <header className="place-details-header">
            <h1>{place.name}</h1>
            <span className="place-details-tag">
              {place.type === "stay" ? "Stay" : "Travel"}
            </span>
          </header>

          <div className="place-details-meta">
            <span className="place-details-city">📍 {place.city}</span>
            <span className="place-details-rating">⭐ {place.rating}</span>
            <span className="place-details-price">₹{place.price}</span>
          </div>

          <p className="place-details-text">
            Plan your visit to {place.city} with this{" "}
            {place.type === "stay" ? "stay option" : "travel spot"}. Save it to
            your wishlist and compare it with other places as you design your
            perfect trip.
          </p>
        </div>
      </div>
    </section>
  );
}

export default PlaceDetails;
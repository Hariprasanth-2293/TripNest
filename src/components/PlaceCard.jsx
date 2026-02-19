import { Link } from "react-router-dom";

function PlaceCard({ place, onToggleWish, isWished }) {
  return (
    <div className="place-card">
      <div className="place-card-header">
        <h3 className="place-name">{place.name}</h3>
        <span className="place-price">₹{place.price}</span>
      </div>

      <div className="place-meta">
        <span className="place-type">
          {place.type === "stay" ? "Stay" : "Travel"}
        </span>
        <span className="place-rating">⭐ {place.rating}</span>
      </div>

      <div className="place-actions">
        <Link to={`/place/${place.id}`} className="place-view-link">
          <button type="button" className="btn-primary btn-sm">
            View details
          </button>
        </Link>

        <button
          type="button"
          className={`btn-secondary btn-sm ${isWished ? "is-active" : ""}`}
          onClick={() => onToggleWish(place)}
        >
          {isWished ? "Saved" : "Save"}
        </button>
      </div>
    </div>
  );
}

export default PlaceCard;
import { useState } from "react";
import { Link } from "react-router-dom";
import PlaceCard from "../components/PlaceCard";

function Wishlist() {
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  });

  const removeFromWishlist = (place) => {
    const updated = wishlist.filter((p) => p.id !== place.id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const clearWishlist = () => {
    setWishlist([]);
    localStorage.setItem("wishlist", JSON.stringify([]));
  };

  const hasItems = wishlist.length > 0;

  return (
    <section className="wishlist-page">
      <div className="wishlist-inner">
        <header className="wishlist-header">
          <div>
            <h1>Your Wishlist</h1>
            <p>
              Save places you love while exploring cities. Use this list to
              compare options and plan your next trip with TripNest.
            </p>
          </div>

          {hasItems && (
            <div className="wishlist-header-right">
              <span className="wishlist-count">
                {wishlist.length} saved {wishlist.length === 1 ? "place" : "places"}
              </span>
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={clearWishlist}
              >
                Clear all
              </button>
            </div>
          )}
        </header>

        {!hasItems && (
          <div className="wishlist-empty">
            <h2>No saved places yet</h2>
            <p>
              Browse any city and use the <strong>Save</strong> button on a card
              to add it to your wishlist.
            </p>
            <Link to="/explore" className="wishlist-empty-link">
              <button type="button" className="btn-primary">
                Start exploring
              </button>
            </Link>
          </div>
        )}

        {hasItems && (
          <div className="place-container wishlist-grid">
            {wishlist.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onToggleWish={removeFromWishlist}
                isWished={true}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Wishlist;
import { useState } from "react";
import places from "../data/places";
import PlaceCard from "../components/PlaceCard";
import Filter from "../components/Filter";

function City({ selectedCity }) {
  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState("");
  const [search, setSearch] = useState("");

  // Wishlist – lazy init from localStorage
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  });

  // Toggle wishlist + persist
  const toggleWishlist = (place) => {
    setWishlist((prev) => {
      const updated = prev.some((p) => p.id === place.id)
        ? prev.filter((p) => p.id !== place.id)
        : [...prev, place];

      localStorage.setItem("wishlist", JSON.stringify(updated));
      return updated;
    });
  };

  // Filter logic
  const filteredPlaces = places
    .filter((p) => p.city === selectedCity)
    .filter((p) => (category === "all" ? true : p.type === category))
    .filter((p) => (maxPrice ? p.price <= maxPrice : true))
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="city-page">
      <div className="city-inner">
        <header className="city-header">
          <h1 className="city-title">{selectedCity} – Explore</h1>
          <p className="city-subtitle">
            Browse curated travel spots and stays. Filter by type, budget, and
            search to plan your perfect trip in {selectedCity}.
          </p>
        </header>

        <div className="city-toolbar">
          <input
            type="text"
            className="city-search"
            placeholder="Search places..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Filter
            category={category}
            setCategory={setCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
          />
        </div>

        <div className="place-container">
          {filteredPlaces.length === 0 && (
            <p className="city-empty">
              No places match your filters. Try changing search or budget.
            </p>
          )}

          {filteredPlaces.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              onToggleWish={toggleWishlist}
              isWished={wishlist.some((p) => p.id === place.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default City;
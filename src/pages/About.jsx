import cities from "../data/cities";

function About() {
  const sampleCities = cities.slice(0, 3);

  return (
    <section className="about-page">
      <div className="about-inner">
        {/* Intro */}
        <header className="about-hero">
          <h1>About TripNest</h1>
          <p>
            TripNest is a modern city travel companion that helps you discover
            places to visit, find stays, and plan trips with a clean, focused
            interface.
          </p>
        </header>

        {/* Two-column layout */}
        <div className="about-layout">
          <div className="about-content">
            <h2>Built for real city trips</h2>
            <p>
              TripNest is designed like a real-world product: city-first
              exploration, travel and stay categories, powerful filters, and a
              wishlist powered by localStorage.
            </p>
            <p>
              The goal is to feel like a lightweight version of popular travel
              apps while keeping the codebase simple, readable, and
              resume‑ready.
            </p>

            <ul className="about-list">
              <li>City-based discovery with curated cards</li>
              <li>Filter by category, budget, and search</li>
              <li>Wishlist for saving and revisiting places</li>
              <li>Clean routing and responsive layout</li>
            </ul>

            <div className="about-stats">
              <div className="about-stat">
                <span className="about-stat-number">3+</span>
                <span className="about-stat-label">Cities in this demo</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-number">100%</span>
                <span className="about-stat-label">Front‑end focused</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-number">Resume</span>
                <span className="about-stat-label">Ready project</span>
              </div>
            </div>
          </div>

          {/* Visual side with images */}
          <aside className="about-gallery">
            <div className="about-gallery-card">
              <span className="about-gallery-badge">City preview</span>
              <div className="about-gallery-images">
                {sampleCities.map((city) => (
                  <figure key={city.id} className="about-city-figure">
                    <img
                      src={city.image}
                      alt={city.name}
                      className="about-city-image"
                    />
                    <figcaption>{city.name}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="about-gallery-caption">
                TripNest uses a consistent card layout and imagery to keep the
                experience familiar and easy to scan, just like leading travel
                platforms.
              </p>
            </div>
          </aside>
        </div>

        {/* How it works */}
        <section className="about-how">
          <h2>How TripNest works</h2>
          <div className="about-steps">
            <div className="about-step">
              <span className="about-step-number">1</span>
              <h3>Select a city</h3>
              <p>Start from the home or explore page and pick a city.</p>
            </div>
            <div className="about-step">
              <span className="about-step-number">2</span>
              <h3>Filter & discover</h3>
              <p>
                Use search, category, and budget filters to find places that fit
                your trip.
              </p>
            </div>
            <div className="about-step">
              <span className="about-step-number">3</span>
              <h3>Save to wishlist</h3>
              <p>
                Save interesting places to your wishlist and come back anytime –
                stored in your browser.
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

export default About;
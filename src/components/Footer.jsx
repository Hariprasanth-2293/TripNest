function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>TripNest</h3>
        <p>Your City Travel Companion</p>

        <div className="footer-links">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <span>Wishlist</span>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} TripNest. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

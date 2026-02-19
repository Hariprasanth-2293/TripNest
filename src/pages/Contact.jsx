function Contact() {
  return (
    <section className="contact-page">
      <div className="contact-inner">
        {/* Intro */}
        <header className="contact-hero">
          <h1>Contact TripNest</h1>
          <p>
            Have feedback, a feature idea, or found a bug? Send us a quick
            message and we&apos;ll get back to you as soon as we can.
          </p>
        </header>

        <div className="contact-layout">
          {/* Info / details */}
          <div className="contact-info">
            <div className="contact-card">
              <h2>We&apos;d love to hear from you</h2>
              <p>
                TripNest is a front‑end focused travel companion. This contact
                form is a demo UI, but it reflects how a real product support
                page would look and feel.
              </p>

              <div className="contact-meta">
                <div className="contact-meta-item">
                  <span className="contact-meta-label">Support email</span>
                  <span className="contact-meta-value">
                    support@tripnest.com
                  </span>
                </div>
                <div className="contact-meta-item">
                  <span className="contact-meta-label">Response time</span>
                  <span className="contact-meta-value">
                    Within 1–2 business days
                  </span>
                </div>
                <div className="contact-meta-item">
                  <span className="contact-meta-label">Built for</span>
                  <span className="contact-meta-value">
                    Portfolio &amp; real‑world UI practice
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="contact-form">
            <div className="contact-form-group">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="topic">Topic</label>
              <select id="topic" defaultValue="feedback">
                <option value="feedback">General feedback</option>
                <option value="bug">Bug report</option>
                <option value="feature">Feature suggestion</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="contact-form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="4"
                placeholder="Tell us how we can improve TripNest..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-primary contact-submit">
              Send message
            </button>

            <p className="contact-hint">
              This is a demo form for the TripNest UI. In a production app this
              would send your message to our support team.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
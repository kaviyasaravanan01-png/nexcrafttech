const ADDRESS = "17/6 Bharathiyar Street, MGR Nagar, Chennai 600078";
const MAPS_URL =
  "https://maps.google.com/?q=17/6+Bharathiyar+Street,+MGR+Nagar,+Chennai+600078";

export default function Map() {
  return (
    <section id="location" className="location-section">
      <div className="location-wrap">
        <a
          className="location-map"
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open NexCraft Technologies headquarters in Google Maps"
        >
          <span className="location-map-grid" aria-hidden="true" />
          <span className="location-map-pin" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"
                fill="#c9a96e"
              />
              <circle cx="12" cy="10" r="2.4" fill="#09090b" />
            </svg>
          </span>
          <span className="location-map-label">MGR Nagar · Chennai</span>
          <span className="location-map-open">Open map →</span>
        </a>

        <div className="location-details">
          <p className="location-eyebrow">Headquarters</p>
          <h2 className="location-heading">
            Our <span className="gradient-text">Location</span>
          </h2>
          <p className="location-address">{ADDRESS}</p>
          <p className="location-note">
            Visits by appointment. Call windows overlap IST and AEST for teams in India and Australia.
          </p>
          <div className="location-actions">
            <a href="#contact" className="location-primary">
              Book a Call
            </a>
            <a
              href={MAPS_URL}
              className="location-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Directions →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link, useParams } from "react-router-dom";
import destinations from "../data/destinations.json";

function DestinationDetails({ favorites, onToggleFavorite }) {
  const { id } = useParams();
  const destination = destinations.find((item) => item.id === Number(id));

  if (!destination) {
    return (
      <section className="section page-section not-found">
        <span className="error-code">Oops!</span>
        <h1>Destination Not Found</h1>
        <p className="section-subtitle">We couldn't find a destination with ID "{id}".</p>
        <Link className="primary-btn" to="/destinations">Browse destinations</Link>
      </section>
    );
  }

  const saved = favorites.includes(destination.id);

  return (
    <section className="section page-section details-page">
      <img className="details-hero" src={destination.image} alt={destination.name} />
      <span className="eyebrow dark">{destination.category} · {destination.region}</span>
      <h1>{destination.name}</h1>
      <p className="section-subtitle">📍 {destination.location}</p>
      <p className="details-description">{destination.description}</p>

      <div className="destination-info-grid">
        <article className="info-panel">
          <span>🗺️</span><h2>Popular Attractions</h2>
          <ul>{destination.attractions.map((place) => <li key={place}>{place}</li>)}</ul>
        </article>
        <article className="info-panel">
          <span>☀️</span><h2>Best Time to Visit</h2>
          <p>{destination.bestTime}</p>
        </article>
        <article className="info-panel">
          <span>💰</span><h2>Estimated Budget</h2>
          <p className="budget-amount">₹{destination.price.toLocaleString("en-IN")}</p>
          <p>Approximate budget per person. Actual costs may vary.</p>
        </article>
        <article className="info-panel">
          <span>✈️</span><h2>Travel Information</h2>
          <p>{destination.travelInfo}</p>
        </article>
      </div>

      <div className="details-actions">
        <button className="favorite-btn" onClick={() => onToggleFavorite(destination.id)}>
          {saved ? "♥ Remove from favorites" : "♡ Add to favorites"}
        </button>
        <Link className="primary-btn" to="/contact">Send travel inquiry</Link>
        <Link className="text-link" to="/destinations">← All destinations</Link>
      </div>
    </section>
  );
}
export default DestinationDetails;

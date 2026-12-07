import { Link } from "react-router-dom";
function DestinationCard({ destination, isFavorite, onToggleFavorite }) {
  return <article className="destination-card">
    <Link to={`/destinations/${destination.id}`}><img src={destination.image} alt={destination.name} loading="lazy" /></Link>
    <div className="card-content">
      <div className="card-heading"><h3><Link to={`/destinations/${destination.id}`}>{destination.name}</Link></h3><span className="category-tag">{destination.category}</span></div>
      <p className="muted">📍 {destination.location} · {destination.region}</p>
      <p>{destination.description}</p>
      <div className="card-bottom"><strong>₹{destination.price.toLocaleString("en-IN")}</strong>
        <button className="favorite-btn" onClick={() => onToggleFavorite(destination.id)}>{isFavorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}</button>
      </div>
      <Link className="details-link" to={`/destinations/${destination.id}`}>View details →</Link>
    </div>
  </article>;
}
export default DestinationCard;
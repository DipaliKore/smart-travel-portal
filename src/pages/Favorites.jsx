import { Link } from "react-router-dom";
import destinations from "../data/destinations.json";
import DestinationList from "../components/DestinationList";

function Favorites({ favorites, onToggleFavorite }) {
  const saved = destinations.filter((item) => favorites.includes(item.id));

  return (
    <section className="section page-section">
      <span className="eyebrow dark">YOUR PERSONAL COLLECTION</span>
      <h1>My Favorites ♥</h1>
      <p className="section-subtitle">The places you have saved for later.</p>
      {saved.length > 0 ? (
        <DestinationList
          destinations={saved}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        <div className="empty-state">
          <span>♡</span>
          <h3>No favorite destinations yet</h3>
          <p>Explore destinations and add the places you love to your favorites.</p>
          <Link className="primary-btn" to="/destinations">Explore Destinations →</Link>
        </div>
      )}
    </section>
  );
}

export default Favorites;

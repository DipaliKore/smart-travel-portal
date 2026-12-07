import { Link } from "react-router-dom";
import destinations from "../data/destinations.json";
import packages from "../data/packages.json";
import DestinationList from "../components/DestinationList";

const categories = [
  { name: "Beach", icon: "🏖️", description: "Relax by beautiful beaches and clear blue water." },
  { name: "Mountain", icon: "⛰️", description: "Enjoy peaceful hills, nature and adventure." },
  { name: "City", icon: "🌆", description: "Explore famous cities, culture and attractions." }
];

function Home({ favorites, onToggleFavorite }) {
  const featuredDestinations = destinations.slice(0, 3);
  const popularPackages = packages.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>
          <h1>Discover Your<br />Next Adventure</h1>
          <p>Explore beautiful destinations, find trips that fit your budget and create unforgettable memories.</p>
          <Link to="/destinations" className="primary-btn">Explore Destinations <span>→</span></Link>
        </div>
        <div className="hero-note">✦ Make memories around the world</div>
      </section>

      <section className="dashboard-summary" aria-label="Travel dashboard summary">
        <div className="summary-card"><span className="summary-icon">🌍</span><div><strong>{destinations.length}</strong><span>Destinations</span></div></div>
        <div className="summary-card"><span className="summary-icon">🧳</span><div><strong>{packages.length}</strong><span>Available Packages</span></div></div>
        <div className="summary-card"><span className="summary-icon">❤️</span><div><strong>{favorites.length}</strong><span>Your Favorites</span></div></div>
      </section>

      <section className="section category-section">
        <div className="section-top"><div><span className="eyebrow dark">CHOOSE YOUR EXPERIENCE</span><h2>Explore By Category</h2><p className="section-subtitle">Find a trip that matches the way you love to travel.</p></div></div>
        <div className="category-grid">
          {categories.map(category => (
            <Link className="category-card" to="/destinations" key={category.name}>
              <span>{category.icon}</span><h3>{category.name} Escapes</h3><p>{category.description}</p><b>Explore destinations →</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-top"><div><span className="eyebrow dark">HANDPICKED FOR YOU</span><h2>Popular Destinations</h2><p className="section-subtitle">A little inspiration for your next great escape.</p></div><Link to="/destinations" className="text-link">View all destinations →</Link></div>
        <DestinationList destinations={featuredDestinations} favorites={favorites} onToggleFavorite={onToggleFavorite} />
      </section>

      <section className="section popular-packages-section">
        <div className="section-top"><div><span className="eyebrow dark">PLAN YOUR NEXT TRIP</span><h2>Popular Tour Packages</h2><p className="section-subtitle">Explore packages with exciting travel experiences.</p></div><Link to="/packages" className="text-link">View all packages →</Link></div>
        <div className="home-package-grid">
          {popularPackages.map(item => (
            <article className="home-package-card" key={item.id}>
              <img src={item.image} alt={item.name} loading="lazy" />
              <div><span className="category-tag">{item.duration}</span><h3>{item.name}</h3><p>{item.description}</p><div className="home-package-bottom"><strong>₹{item.price.toLocaleString("en-IN")}</strong><Link to="/packages">Explore packages →</Link></div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="why-section">
        <span className="eyebrow dark">TRAVEL MADE SIMPLE</span><h2>Why Travel With Us?</h2>
        <div className="features">
          <div><span>🌍</span><h3>Amazing Places</h3><p>Discover memorable destinations around the world.</p></div>
          <div><span>💰</span><h3>Budget Friendly</h3><p>Find options that match your travel budget.</p></div>
          <div><span>✈️</span><h3>Easy Planning</h3><p>Explore packages and plan your next journey.</p></div>
        </div>
      </section>
    </>
  );
}
export default Home;

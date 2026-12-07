function PackageCard({ item, onViewDetails, isSelected }) {
  return (
    <article className="package-card">
      <img src={item.image} alt={item.name} loading="lazy" />
      <div className="card-content">
        <div className="package-card-heading">
          <h3>{item.name}</h3>
          <span className="category-tag">{item.duration}</span>
        </div>
        <p className="muted">📍 {item.destination}</p>
        <p>{item.description}</p>
        <div className="package-highlights-preview">
          {item.highlights.slice(0, 2).map((highlight) => <span key={highlight}>✓ {highlight}</span>)}
        </div>
        <div className="card-bottom">
          <strong>₹{item.price.toLocaleString("en-IN")}</strong>
          <button type="button" className="small-btn" onClick={() => onViewDetails(item.id)}>
            {isSelected ? "Hide Details" : "View Details"}
          </button>
        </div>
      </div>
    </article>
  );
}
export default PackageCard;

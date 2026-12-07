import { useMemo, useState } from "react";
import packages from "../data/packages.json";
import PackageCard from "../components/PackageCard";

function Packages() {
  const [maxPrice, setMaxPrice] = useState("all");
  const [duration, setDuration] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedId, setSelectedId] = useState(null);

  const filteredPackages = useMemo(() => {
    let result = packages.filter((item) => {
      const matchesPrice = maxPrice === "all" || item.price <= Number(maxPrice);
      const matchesDuration = duration === "all" ||
        (duration === "short" && item.durationDays <= 4) ||
        (duration === "medium" && item.durationDays >= 5 && item.durationDays <= 6) ||
        (duration === "long" && item.durationDays >= 7);
      return matchesPrice && matchesDuration;
    });

    if (sortOrder === "low-high") result = [...result].sort((a, b) => a.price - b.price);
    if (sortOrder === "high-low") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [maxPrice, duration, sortOrder]);

  const selectedPackage = packages.find((item) => item.id === selectedId);

  function resetFilters() {
    setMaxPrice("all");
    setDuration("all");
    setSortOrder("default");
    setSelectedId(null);
  }

  return (
    <section className="section page-section">
      <span className="eyebrow dark">CURATED TRIPS</span>
      <h1>Travel Packages</h1>
      <p className="section-subtitle">Choose a trip that matches your time and budget.</p>

      <div className="package-filters">
        <label>Maximum price
          <select value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)}>
            <option value="all">Any budget</option>
            <option value="20000">Up to ₹20,000</option>
            <option value="50000">Up to ₹50,000</option>
            <option value="80000">Up to ₹80,000</option>
            <option value="100000">Up to ₹1,00,000</option>
          </select>
        </label>
        <label>Trip duration
          <select value={duration} onChange={(event) => setDuration(event.target.value)}>
            <option value="all">Any duration</option>
            <option value="short">Short (up to 4 days)</option>
            <option value="medium">Medium (5–6 days)</option>
            <option value="long">Long (7+ days)</option>
          </select>
        </label>
        <label>Sort by price
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="default">Recommended order</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </label>
        <button type="button" className="reset-btn package-reset" onClick={resetFilters}>Reset filters</button>
      </div>

      <p className="package-results">Showing <strong>{filteredPackages.length}</strong> of {packages.length} packages</p>

      {filteredPackages.length === 0 ? (
        <div className="empty-state">
          <span>🧳</span><h3>No packages match your filters</h3>
          <p>Try changing your budget or trip duration.</p>
          <button type="button" className="small-btn" onClick={resetFilters}>Clear filters</button>
        </div>
      ) : (
        <div className="destination-grid">
          {filteredPackages.map((item) => (
            <PackageCard key={item.id} item={item} isSelected={selectedId === item.id}
              onViewDetails={(id) => setSelectedId(current => current === id ? null : id)} />
          ))}
        </div>
      )}

      {selectedPackage && (
        <section className="package-details-panel" aria-live="polite">
          <span className="eyebrow dark">PACKAGE DETAILS</span>
          <h2>{selectedPackage.name}</h2>
          <p className="package-detail-meta">📍 {selectedPackage.destination} <span>·</span> 🗓️ {selectedPackage.duration}</p>
          <p>{selectedPackage.description}</p>
          <h3>Highlights</h3>
          <ul>{selectedPackage.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          <p className="package-detail-price">Estimated price: ₹{selectedPackage.price.toLocaleString("en-IN")} per person</p>
          <p className="package-detail-note">Prices are estimates and may change based on travel dates and availability.</p>
        </section>
      )}
    </section>
  );
}
export default Packages;

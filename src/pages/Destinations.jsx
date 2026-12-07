import { useMemo, useState } from "react";
import destinations from "../data/destinations.json";
import DestinationList from "../components/DestinationList";

function Destinations({ favorites, onToggleFavorite }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [budget, setBudget] = useState("All");

  const filtered = useMemo(() => destinations.filter((item) => {
    const term = search.trim().toLowerCase();
    const matchesSearch = item.name.toLowerCase().includes(term) || item.location.toLowerCase().includes(term);
    const matchesCategory = category === "All" || item.category === category;
    const matchesRegion = region === "All" || item.region === region;
    const matchesBudget = budget === "All" ||
      (budget === "low" && item.price <= 30000) ||
      (budget === "medium" && item.price > 30000 && item.price <= 70000) ||
      (budget === "high" && item.price > 70000);
    return matchesSearch && matchesCategory && matchesRegion && matchesBudget;
  }), [search, category, region, budget]);

  function resetFilters() { setSearch(""); setCategory("All"); setRegion("All"); setBudget("All"); }

  return (
    <section className="section page-section">
      <span className="eyebrow dark">FIND YOUR NEXT ESCAPE</span>
      <h1>Explore Destinations</h1>
      <p className="section-subtitle">Search and filter places to find the trip that feels right for you.</p>
      <div className="filters">
        <input aria-label="Search destination" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="⌕  Search name or location..." />
        <select aria-label="Category filter" value={category} onChange={(e) => setCategory(e.target.value)}><option value="All">All categories</option><option>Beach</option><option>Mountain</option><option>City</option></select>
        <select aria-label="Region filter" value={region} onChange={(e) => setRegion(e.target.value)}><option value="All">All regions</option><option>Asia</option><option>Europe</option><option>Middle East</option></select>
        <select aria-label="Budget filter" value={budget} onChange={(e) => setBudget(e.target.value)}><option value="All">All budgets</option><option value="low">Below ₹30,000</option><option value="medium">₹30,000 – ₹70,000</option><option value="high">Above ₹70,000</option></select>
      </div>
      <div className="results-row"><p>Showing <strong>{filtered.length}</strong> of {destinations.length} destinations</p><button className="reset-btn" onClick={resetFilters}>Reset filters ↺</button></div>
      <DestinationList destinations={filtered} favorites={favorites} onToggleFavorite={onToggleFavorite} />
    </section>
  );
}
export default Destinations;
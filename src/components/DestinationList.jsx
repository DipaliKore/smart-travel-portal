import DestinationCard from "./DestinationCard";

function DestinationList({ destinations, favorites, onToggleFavorite }) {
  if (!destinations.length) {
    return <div className="empty-state"><span>🔎</span><h3>No destinations found</h3><p>Try changing your search or filters.</p></div>;
  }
  return (
    <div className="destination-grid">
      {destinations.map((destination) => (
        <DestinationCard key={destination.id} destination={destination}
          isFavorite={favorites.includes(destination.id)} onToggleFavorite={onToggleFavorite} />
      ))}
    </div>
  );
}
export default DestinationList;
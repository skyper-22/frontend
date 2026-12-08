import { Link } from "react-router-dom";

export default function ListingCard({ listing }) {
  return (
    <Link to={`/listings/${listing.id}`} className="listing-card">
      <div className="listing-game">{listing.game}</div>
      <div className="listing-title">{listing.title}</div>
      <div className="listing-seller">{listing.seller?.displayName}</div>
      <div className="listing-price">{(listing.priceCents / 100).toFixed(0)} ₽</div>
    </Link>
  );
}

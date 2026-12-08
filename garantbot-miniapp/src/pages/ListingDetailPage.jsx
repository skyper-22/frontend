import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function ListingDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [error, setError] = useState("");
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    api.getListing(id).then(setListing).catch((err) => setError(err.message));
  }, [id]);

  async function handleBuy() {
    setError("");
    setBuying(true);
    try {
      const deal = await api.createDeal(listing.id);
      navigate(`/deals/${deal.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBuying(false);
    }
  }

  if (error && !listing) return <div className="page error-text">{error}</div>;
  if (!listing) return <div className="page">Загрузка…</div>;

  const isOwnListing = user?.id === listing.sellerId;

  return (
    <div className="page">
      <div className="listing-game">{listing.game}</div>
      <h1>{listing.title}</h1>
      <p className="subtitle" style={{ margin: "8px 0 16px", whiteSpace: "pre-wrap" }}>
        {listing.description}
      </p>

      <div className="card">
        <div className="kv-row">
          <span className="k">Продавец</span>
          <span>{listing.seller?.displayName}</span>
        </div>
        <div className="kv-row">
          <span className="k">Цена</span>
          <span style={{ fontWeight: 800 }}>{(listing.priceCents / 100).toFixed(0)} ₽</span>
        </div>
        <div className="kv-row">
          <span className="k">Статус</span>
          <span>{listing.status === "ACTIVE" ? "в продаже" : "продано"}</span>
        </div>
      </div>

      {error && <div className="error-text" style={{ marginTop: 12 }}>{error}</div>}

      {!isOwnListing && listing.status === "ACTIVE" && (
        <div style={{ marginTop: 14 }}>
          {user ? (
            <button className="btn" onClick={handleBuy} disabled={buying}>
              {buying ? "Открываем сделку…" : "Купить под гарант"}
            </button>
          ) : (
            <button className="btn" onClick={() => navigate("/login")}>
              Войдите, чтобы купить
            </button>
          )}
        </div>
      )}
      {isOwnListing && <p className="subtitle" style={{ marginTop: 14 }}>Это ваше объявление.</p>}
    </div>
  );
}

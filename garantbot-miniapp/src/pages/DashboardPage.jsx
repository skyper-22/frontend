import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import { statusLabel } from "../components/DealStepper.jsx";

export default function DashboardPage() {
  const { user } = useAuth();
  const [deals, setDeals] = useState([]);
  const [tab, setTab] = useState("buying");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .listDeals()
      .then(setDeals)
      .finally(() => setLoading(false));
  }, []);

  const filtered = deals.filter((d) => (tab === "buying" ? d.buyerId === user.id : d.sellerId === user.id));

  return (
    <div className="page">
      <h1>Сделки</h1>
      <div className="tabs" style={{ marginTop: 14 }}>
        <button className={`tab ${tab === "buying" ? "active" : ""}`} onClick={() => setTab("buying")}>
          Покупки
        </button>
        <button className={`tab ${tab === "selling" ? "active" : ""}`} onClick={() => setTab("selling")}>
          Продажи
        </button>
      </div>

      {loading ? (
        <p className="subtitle">Загрузка…</p>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          {tab === "buying" ? "Вы пока ничего не покупали." : "У вас пока нет продаж."}
        </div>
      ) : (
        filtered.map((deal) => (
          <Link key={deal.id} to={`/deals/${deal.id}`} className="deal-row">
            <div>
              <div style={{ fontWeight: 700 }}>{deal.listing.title}</div>
              <div className="meta">{(deal.priceCents / 100).toFixed(0)} ₽</div>
            </div>
            <span className={`status-pill ${deal.status}`}>{statusLabel(deal.status)}</span>
          </Link>
        ))
      )}
    </div>
  );
}

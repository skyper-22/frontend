import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client.js";

export default function CatalogPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.listListings().then((data) => {
      setListings(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="panel on" style={{ padding: '20px' }}><h1 className="screen-title">Загрузка...</h1></div>;

  return (
    <div className="panel on" style={{ padding: '16px', paddingBottom: '100px' }}>
      <div className="screen-head" style={{ marginBottom: '20px' }}>
        <h1 className="screen-title" style={{ margin: 0, fontSize: '24px', color: '#fff' }}>Маркетплейс</h1>
        <p className="hint-text" style={{ margin: '4px 0 0', color: '#9aa3b5', fontSize: '14px' }}>Безопасные сделки</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {listings.map((item) => (
          <div key={item.id} className="ios-card" style={{ padding: '12px', display: 'flex', flexDirection: 'column', background: '#1c1e26', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: '10px', color: '#2663f0', fontWeight: 'bold', textTransform: 'uppercase' }}>{item.game}</div>
            <div style={{ fontWeight: 'bold', fontSize: '14px', margin: '4px 0', color: '#fff', flex: 1 }}>{item.title}</div>
            <div style={{ fontSize: '12px', color: '#9aa3b5', marginBottom: '12px' }}>@{item.seller?.displayName || "user"}</div>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: '800', fontSize: '16px', color: '#fff' }}>{(item.priceCents / 100).toFixed(0)} ₽</div>
              <Link to={`/listings/${item.id}`} className="btn-ios btn-blue" style={{ width: "auto", padding: "6px 12px", minHeight: "32px", fontSize: "12px", borderRadius: '10px', background: '#2663f0', color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                Купить
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      {listings.length === 0 && (
        <div style={{ padding: '40px 20px', textAlign: 'center', color: '#9aa3b5', background: '#1c1e26', borderRadius: '16px' }}>Пока нет активных лотов</div>
      )}
    </div>
  );
}
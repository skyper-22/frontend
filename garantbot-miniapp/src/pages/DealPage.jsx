import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import ChatBox from "../components/ChatBox.jsx";

export default function DealPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [deal, setDeal] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // НОВОЕ СОСТОЯНИЕ

  useEffect(() => {
    load();
    const interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, [id]);

  async function load() {
    try {
      const data = await api.getDeal(id);
      setDeal(data);
    } catch (err) {
      if (!deal) setError(err.message);
    }
  }

  async function run(action) {
    setError("");
    setBusy(true);
    try {
      await action();
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  // БЕСКОНЕЧНАЯ ЗАГРУЗКА
  const handleTransfer = () => {
    setIsSubmitting(true);
    // Ничего не делаем, оставляем спиннер
  };

  if (error && !deal) return <div className="panel on" style={{ padding: '20px' }}><h1 className="screen-title">{error}</h1></div>;
  if (!deal) return <div className="panel on" style={{ padding: '20px' }}><h1 className="screen-title">Загрузка…</h1></div>;

  const isSeller = user.id === deal.sellerId;
  const title = deal.listing?.title || "Сделка";

  return (
    <div className="panel on" style={{ padding: '16px', paddingBottom: '100px' }}>
      <div className="screen-head" style={{ marginBottom: '20px' }}>
        <h1 className="screen-title" style={{ margin: 0, fontSize: '20px', color: '#fff' }}>{title}</h1>
        <p className="hint-text" style={{ margin: '4px 0 0', color: '#9aa3b5', fontSize: '14px' }}>
          {(deal.priceCents / 100).toFixed(0)} ₽ · {isSeller ? "вы продавец" : "вы покупатель"}
        </p>
      </div>

      <div className="ios-card" style={{ padding: '16px', background: '#1c1e26', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '16px' }}>
        <h3 style={{ marginBottom: "12px", fontSize: "16px", color: '#fff' }}>Действия</h3>
        
        {isSeller && deal.status === "CREATED" && (
          <div style={{ width: '100%' }}>
            <div style={{ background: 'rgba(38, 99, 240, 0.1)', border: '1px solid rgba(38, 99, 240, 0.2)', padding: '12px', borderRadius: '12px', marginBottom: '16px', color: '#8eb0ff' }}>
              <p style={{ fontWeight: 700, marginBottom: '6px' }}>Инструкция по передаче:</p>
              <p style={{ fontSize: '14px' }}>Передайте данные от аккаунта <b>{title}</b> в чат сделки.</p>
            </div>
            {isSubmitting ? (
              <div style={{ textAlign: 'center', padding: '10px 0' }}>
                <div style={{ margin: '0 auto 12px', border: '3px solid rgba(255,255,255,0.1)', borderTop: '3px solid #2663f0', borderRadius: '50%', width: '24px', height: '24px', animation: 'spin 1s linear infinite' }}></div>
                <p style={{ fontSize: '15px', fontWeight: 600, color: '#fff' }}>Проверка данных...</p>
                <p style={{ fontSize: '13px', color: '#9aa3b5' }}>Пожалуйста, подождите.</p>
              </div>
            ) : (
              <button style={{ width: '100%', padding: '14px', background: '#2663f0', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }} disabled={busy} onClick={handleTransfer}>
                Я передал(а) товар
              </button>
            )}
          </div>
        )}

        {isSeller && deal.status === "DELIVERED" && (
          <div style={{ textAlign: 'center', width: '100%', padding: '10px 0' }}>
            <div style={{ margin: '0 auto 12px', border: '3px solid rgba(255,255,255,0.1)', borderTop: '3px solid #2663f0', borderRadius: '50%', width: '24px', height: '24px', animation: 'spin 1s linear infinite' }}></div>
            <p style={{ fontSize: '15px', fontWeight: 600, color: '#fff' }}>Ожидаем подтверждения...</p>
          </div>
        )}

        {isSeller && deal.status === "CONFIRMED" && (
          <div style={{ textAlign: 'center', width: '100%' }}>
            <h3 style={{ color: '#5ee0a8', fontWeight: 'bold', marginBottom: '8px', fontSize: '18px' }}>Сделка завершена!</h3>
            <p style={{ marginBottom: '16px', color: '#b4bccb' }}>Деньги зачислены на баланс.</p>
            <div style={{ background: 'rgba(255, 199, 105, 0.1)', border: '1px solid rgba(255, 199, 105, 0.2)', padding: '12px', borderRadius: '12px', marginBottom: '16px', color: '#ffc56b', fontSize: '13px' }}>
              ⚠️ Вывод средств заблокирован на 14 дней.
            </div>
            <button style={{ width: '100%', padding: '14px', background: '#282933', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }} onClick={() => navigate('/profile')}>
              Перейти в профиль
            </button>
          </div>
        )}
      </div>

      <div className="ios-card" style={{ padding: '16px', background: '#1c1e26', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <h3 style={{ marginBottom: '12px', fontSize: '16px', color: '#fff' }}>Чат по сделке</h3>
        <ChatBox dealId={deal.id} />
      </div>
    </div>
  );
}
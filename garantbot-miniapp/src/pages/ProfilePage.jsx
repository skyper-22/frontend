import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [timeLeft, setTimeLeft] = useState("");
  const [canWithdraw, setCanWithdraw] = useState(true);

  useEffect(() => {
    if (!user?.lockUntil) { setCanWithdraw(true); return; }
    const lockDate = new Date(user.lockUntil);
    const updateTimer = () => {
      const diff = lockDate - new Date();
      if (diff <= 0) { setCanWithdraw(true); setTimeLeft(""); } 
      else {
        setCanWithdraw(false);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        setTimeLeft(`${days} д. ${hours} ч.`);
      }
    };
    updateTimer();
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, [user?.lockUntil]);

  if (!user) return <div className="panel on" style={{ padding: '20px' }}><h1 className="screen-title">Загрузка...</h1></div>;

  return (
    <div className="panel on" style={{ padding: '16px', paddingBottom: '100px' }}>
      <div className="screen-head" style={{ marginBottom: '20px' }}>
        <h1 className="screen-title" style={{ margin: 0, fontSize: '24px', color: '#fff' }}>Профиль</h1>
      </div>

      {/* Карточка с данными (без кнопки) */}
      <div className="ios-card" style={{ padding: '16px', background: '#1c1e26', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <span style={{ color: '#9aa3b5' }}>Имя</span>
          <span style={{ color: '#fff', fontWeight: 'bold' }}>{user.displayName}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <span style={{ color: '#9aa3b5' }}>Баланс</span>
          <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '18px' }}>
            {((user.balance || 0) / 100).toFixed(0)} ₽
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: '#9aa3b5' }}>Рейтинг</span>
          <span style={{ color: '#ffc56b', fontWeight: 'bold' }}>
            ★ {user.rating?.toFixed(1) || "0.0"} ({user.ratingCount || 0})
          </span>
        </div>
        
        {!canWithdraw && (
          <div style={{ margin: '12px 0 0', padding: '12px', background: 'rgba(255, 199, 105, 0.1)', borderRadius: '12px', fontSize: '13px', color: '#ffc56b' }}>
            ⚠️ <b>Вывод средств заблокирован</b><br/>
            Доступно через: {timeLeft}
          </div>
        )}
      </div>

      {/* Кнопка Пополнения (отдельно) */}
      <Link 
        to="/deposit" 
        style={{ display: 'block', textAlign: 'center', textDecoration: 'none', width: '100%', padding: '14px', borderRadius: '12px', fontWeight: 'bold', marginBottom: '10px', background: '#2663f0', color: '#fff', fontSize: '16px' }}
      >
        Пополнить баланс
      </Link>

      {/* Кнопка Вывода */}
      <button 
        style={{ width: '100%', padding: '14px', background: canWithdraw ? '#2663f0' : '#282933', color: canWithdraw ? '#fff' : '#9aa3b5', border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '16px', marginBottom: '10px', cursor: canWithdraw ? 'pointer' : 'not-allowed' }}
        onClick={() => alert("Заявка на вывод создана")} 
        disabled={!canWithdraw}
      >
        {canWithdraw ? "Вывести средства" : "Вывод недоступен"}
      </button>
      
      {/* Кнопка Выхода */}
      <button 
        style={{ width: '100%', padding: '14px', background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }}
        onClick={() => { logout(); navigate("/login"); }}
      >
        Выйти
      </button>
    </div>
  );
}
import { useAuth } from "../context/AuthContext.jsx";

export default function TopBar() {
  const { user } = useAuth();
  return (
    <div className="top-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', position: 'sticky', top: 0, zIndex: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '18px', color: '#fff' }}>
        <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#2663f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>P</span>
        Playerok
      </div>
      {user && <span style={{ background: 'rgba(38, 99, 240, 0.2)', color: '#8eb0ff', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>{((user.balance || 0) / 100).toFixed(0)} ₽</span>}
    </div>
  );
}
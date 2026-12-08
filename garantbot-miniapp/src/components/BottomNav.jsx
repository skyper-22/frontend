import { NavLink } from "react-router-dom";

export default function BottomNav() {
  return (
    <div className="tabbar" style={{ display: 'flex', justifyContent: 'space-around', padding: '10px', position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 10, background: 'rgba(16, 18, 24, 0.9)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
      <NavLink to="/" style={({ isActive }) => ({ color: isActive ? '#8eb0ff' : '#9aa3b5', textDecoration: 'none', fontSize: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center' })}>
        <span style={{ fontSize: '20px' }}>🏠</span> Главная
      </NavLink>
      <NavLink to="/create" style={({ isActive }) => ({ color: isActive ? '#8eb0ff' : '#9aa3b5', textDecoration: 'none', fontSize: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center' })}>
        <span style={{ fontSize: '20px', background: '#2663f0', color: 'white', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '-20px' }}>+</span>
      </NavLink>
      <NavLink to="/profile" style={({ isActive }) => ({ color: isActive ? '#8eb0ff' : '#9aa3b5', textDecoration: 'none', fontSize: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center' })}>
        <span style={{ fontSize: '20px' }}>👤</span> Профиль
      </NavLink>
    </div>
  );
}
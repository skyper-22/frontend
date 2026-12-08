import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <h1>Вход</h1>
      <p className="subtitle">Войдите, чтобы покупать и продавать через гарант-сделки.</p>
      {error && <div className="error-text">{error}</div>}
      <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
        <div className="field">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label>Пароль</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button className="btn" disabled={loading}>
          {loading ? "Входим…" : "Войти"}
        </button>
      </form>
      <p className="subtitle" style={{ marginTop: 14 }}>
        Нет аккаунта? <Link to="/register" style={{ color: "var(--accent)", fontWeight: 700 }}>Создать</Link>
      </p>
    </div>
  );
}

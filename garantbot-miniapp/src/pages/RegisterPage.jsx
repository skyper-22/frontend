import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTelegram } from "../context/TelegramContext.jsx";

export default function RegisterPage() {
  const { register } = useAuth();
  const { telegramUser } = useTelegram();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState(telegramUser?.first_name || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(email, password, displayName);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <h1>Регистрация</h1>
      <p className="subtitle">Один аккаунт — и покупка, и продажа.</p>
      {error && <div className="error-text">{error}</div>}
      <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
        <div className="field">
          <label>Имя</label>
          <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} required />
        </div>
        <div className="field">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label>Пароль (минимум 8 символов)</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />
        </div>
        <button className="btn" disabled={loading}>
          {loading ? "Создаём…" : "Создать аккаунт"}
        </button>
      </form>
      <p className="subtitle" style={{ marginTop: 14 }}>
        Уже есть аккаунт? <Link to="/login" style={{ color: "var(--accent)", fontWeight: 700 }}>Войти</Link>
      </p>
    </div>
  );
}

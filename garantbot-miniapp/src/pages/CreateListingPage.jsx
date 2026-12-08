import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client.js";

// Официальные категории Playerok
const CATEGORIES = [
  { id: "donate", name: "Донат и валюта" },
  { id: "accounts", name: "Аккаунты" },
  { id: "items", name: "Предметы" },
  { id: "top-up", name: "Пополнение баланса" },
  { id: "subscriptions", name: "Подписки" },
  { id: "keys", name: "Ключи" },
  { id: "boost", name: "Буст и услуги" },
  { id: "coaching", name: "Обучение и дизайн" },
  { id: "rent", name: "Аренда" },
  { id: "other", name: "Другое" },
];

// Популярные игры для подсказок (можно дополнить)
const POPULAR_GAMES = [
  "Standoff 2", "Black Russia", "Roblox", "Genshin Impact", 
  "PUBG Mobile", "Mobile Legends", "Brawl Stars", "CS2",
  "Steam", "PlayStation", "Xbox", "Telegram"
];

export default function CreateListingPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [gameSearch, setGameSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showCategoryList, setShowCategoryList] = useState(false);
  const [showGameList, setShowGameList] = useState(false);

  // Фильтрация категорий по поиску
  const filteredCategories = useMemo(() => {
    if (!gameSearch) return CATEGORIES;
    return CATEGORIES.filter(c => 
      c.name.toLowerCase().includes(gameSearch.toLowerCase())
    );
  }, [gameSearch]);

  // Фильтрация игр по поиску
  const filteredGames = useMemo(() => {
    if (!gameSearch) return POPULAR_GAMES;
    return POPULAR_GAMES.filter(g => 
      g.toLowerCase().includes(gameSearch.toLowerCase())
    );
  }, [gameSearch]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!selectedCategory) {
      setError("Выберите категорию");
      return;
    }
    if (!title || !price) {
      setError("Заполните название и цену");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await api.createListing({
        title,
        game: selectedCategory, // Или выбранная игра
        priceCents: Math.round(parseFloat(price) * 100),
        description: "Автоматическая продажа. Безопасная сделка.",
        itemType: "ACCOUNT",
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <h1>Создать лот</h1>
      <p className="subtitle">Выставите товар на продажу</p>

      {error && <div className="error-text">{error}</div>}

      <form onSubmit={handleSubmit} className="card" style={{ marginTop: 16 }}>
        
        {/* Выбор категории */}
        <div className="field">
          <label>Категория</label>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Поиск категории..."
              value={gameSearch || selectedCategory}
              onChange={(e) => {
                setGameSearch(e.target.value);
                setSelectedCategory("");
                setShowCategoryList(true);
              }}
              onFocus={() => setShowCategoryList(true)}
            />
            {showCategoryList && (
              <div style={{
                position: "absolute", top: "100%", left: 0, right: 0,
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: "8px", maxHeight: "200px", overflowY: "auto",
                zIndex: 10, marginTop: "4px"
              }}>
                {filteredCategories.length === 0 ? (
                  <div style={{ padding: "12px", color: "var(--text-muted)", fontSize: "13px" }}>
                    Ничего не найдено
                  </div>
                ) : (
                  filteredCategories.map((cat) => (
                    <div
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.name);
                        setGameSearch(cat.name);
                        setShowCategoryList(false);
                      }}
                      style={{
                        padding: "12px", cursor: "pointer",
                        borderBottom: "1px solid var(--border)",
                        fontSize: "14px"
                      }}
                      onMouseEnter={(e) => e.target.style.background = "var(--accent-soft)"}
                      onMouseLeave={(e) => e.target.style.background = "transparent"}
                    >
                      {cat.name}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Название товара */}
        <div className="field">
          <label>Название товара</label>
          <input
            type="text"
            placeholder="Например: Аккаунт Standoff 2 с ножами"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Цена */}
        <div className="field">
          <label>Цена (₽)</label>
          <input
            type="number"
            placeholder="100"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="1"
          />
        </div>

        <button type="submit" className="btn" disabled={loading} style={{ marginTop: 8 }}>
          {loading ? "Публикация..." : "Опубликовать лот"}
        </button>
      </form>
    </div>
  );
}
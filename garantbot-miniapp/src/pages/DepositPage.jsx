import React, { useState, useEffect } from "react";
import RippleButton from "../components/RippleButton";

const PHONE = "8 921 710 07 22";
const CARD = "2204 1201 4784 8184";
const QUICK_AMOUNTS = [500, 1000, 5000];
const DESKTOP_QUERY = "(min-width: 768px)";

const BANKS = [
  { id: "sber", name: "Сбер", color: "#21A038", letter: "С" },
  { id: "tbank", name: "Т-Банк", color: "#FFDD2D", letter: "Т", dark: true },
  { id: "alfa", name: "Альфа", color: "#EF3124", letter: "А" },
  { id: "vtb", name: "ВТБ", color: "#0A2896", letter: "В" },
];

const STEPS = [
  "Введите сумму и нажмите «Перевести»",
  "Выберите банк и переведите точную сумму по реквизитам",
  "Нажмите «Я оплатил» — деньги зачислятся в течение 5 минут",
];

function useIsDesktop() {
  const get = () =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia(DESKTOP_QUERY).matches
      : false;

  const [isDesktop, setIsDesktop] = useState(get);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  return isDesktop;
}

function defaultNavigate(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

const getStyles = (d) => ({
  page: {
    width: "100%",
    maxWidth: 1000,
    margin: "0 auto",
    padding: d ? "32px 32px 48px" : "20px 16px 40px",
    color: "#fff",
    boxSizing: "border-box",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: d ? "1fr 1fr" : "1fr",
    gap: d ? 24 : 16,
    alignItems: "start",
  },
  header: { gridColumn: "1 / -1" },
  title: { fontSize: d ? 30 : 24, fontWeight: 700, margin: "0 0 6px" },
  balanceLabel: { fontSize: 14, opacity: 0.6, margin: 0 },
  balanceValue: {
    fontSize: d ? 38 : 32,
    fontWeight: 700,
    margin: "2px 0 0",
  },
  card: { padding: d ? 24 : 16, boxSizing: "border-box", minWidth: 0 },
  label: { fontSize: 14, opacity: 0.7, marginBottom: 8, display: "block" },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px 16px",
    fontSize: 18,
    color: "#fff",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 12,
    outline: "none",
  },
  quickRow: { display: "flex", gap: 8, marginTop: 12 },
  quickBtn: (active) => ({
    flex: "1 1 0",
    minWidth: 0,
    padding: "12px 8px",
    fontSize: 15,
    fontWeight: 600,
    color: "#fff",
    cursor: "pointer",
    borderRadius: 12,
    border: active
      ? "1px solid #3b82f6"
      : "1px solid rgba(255,255,255,0.12)",
    background: active ? "rgba(59,130,246,0.2)" : "rgba(255,255,255,0.06)",
  }),
  mainBtn: { width: "100%", padding: "14px 16px", fontSize: 17 },
  infoTitle: { fontSize: 17, fontWeight: 700, margin: "0 0 12px" },
  infoList: {
    margin: 0,
    padding: "0 0 0 20px",
    fontSize: 14,
    lineHeight: 1.6,
    opacity: 0.8,
  },
  sideCol: { display: "flex", flexDirection: "column", gap: 16, minWidth: 0 },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    alignItems: d ? "center" : "flex-end",
    justifyContent: "center",
    padding: d ? 24 : 0,
    boxSizing: "border-box",
    zIndex: 1000,
  },
  sheet: {
    width: "100%",
    maxWidth: d ? 560 : 640,
    maxHeight: d ? "85vh" : "90vh",
    overflowY: "auto",
    boxSizing: "border-box",
    padding: d ? "24px" : "20px 16px 28px",
    borderRadius: d ? 20 : "20px 20px 0 0",
    background: "#1c1c1e",
    color: "#fff",
  },
  sheetHead: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 16,
  },
  sheetTitle: { fontSize: 20, fontWeight: 700, margin: 0 },
  closeBtn: {
    background: "none",
    border: "none",
    color: "#fff",
    opacity: 0.6,
    fontSize: 26,
    lineHeight: 1,
    cursor: "pointer",
    padding: 4,
  },
  bankGrid: {
    display: "grid",
    gridTemplateColumns: d ? "repeat(4, 1fr)" : "repeat(2, 1fr)",
    gap: 12,
  },
  bankTile: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 10,
    padding: "18px 8px",
    color: "#fff",
    cursor: "pointer",
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    fontSize: 15,
    fontWeight: 600,
  },
  bankLogo: (b) => ({
    width: 52,
    height: 52,
    borderRadius: 14,
    background: b.color,
    color: b.dark ? "#000" : "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 24,
    fontWeight: 800,
  }),
  amountBox: { textAlign: "center", padding: "4px 0 16px" },
  amountValue: { fontSize: 30, fontWeight: 700, margin: 0 },
  amountHint: { fontSize: 13, opacity: 0.6, margin: "4px 0 0" },
  reqGrid: {
    display: "grid",
    gridTemplateColumns: d ? "1fr 1fr" : "1fr",
    gap: 12,
  },
  reqBox: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 14,
    borderRadius: 14,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    minWidth: 0,
  },
  reqLabel: { fontSize: 13, opacity: 0.6, margin: 0 },
  reqValue: { fontSize: 18, fontWeight: 600, margin: "2px 0 0" },
  copyBtn: { padding: "10px 14px", fontSize: 14, width: "100%" },
  note: { fontSize: 14, lineHeight: 1.5, opacity: 0.8, margin: "16px 0" },
  backLink: {
    background: "none",
    border: "none",
    color: "#3b82f6",
    fontSize: 15,
    cursor: "pointer",
    padding: "12px 0 0",
    width: "100%",
  },
  successWrap: {
    width: "100%",
    maxWidth: 1000,
    margin: "0 auto",
    padding: d ? "100px 32px" : "64px 16px",
    boxSizing: "border-box",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
  },
  successCard: {
    width: "100%",
    maxWidth: 480,
    boxSizing: "border-box",
    padding: d ? 32 : 24,
    textAlign: "center",
  },
  successIcon: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: "rgba(52,199,89,0.18)",
    color: "#34c759",
    fontSize: 38,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
  },
});

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

function CopyBox({ label, value, st }) {
  const [copied, setCopied] = useState(false);

  const handle = async () => {
    const ok = await copyText(value);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div style={st.reqBox}>
      <div>
        <p style={st.reqLabel}>{label}</p>
        <p style={st.reqValue}>{value}</p>
      </div>
      <RippleButton
        className="btn-ios btn-blue"
        style={st.copyBtn}
        onClick={handle}
      >
        {copied ? "Скопировано ✓" : "Скопировать"}
      </RippleButton>
    </div>
  );
}

export default function DepositPage({
  balance = 0,
  navigate = defaultNavigate,
}) {
  const isDesktop = useIsDesktop();
  const st = getStyles(isDesktop);

  const [amount, setAmount] = useState("");
  const [step, setStep] = useState(null);
  const [bank, setBank] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false); // НОВОЕ СОСТОЯНИЕ

  const numericAmount = Number(amount);
  const canSubmit = numericAmount > 0;

  const formatMoney = (n) =>
    Number(n).toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽";

  const onAmountChange = (e) => {
    setAmount(e.target.value.replace(/[^\d]/g, "").slice(0, 7));
  };

  const closeModal = () => {
    setStep(null);
    setBank(null);
  };

  const pickBank = (b) => {
    setBank(b);
    setStep("details");
  };

  // ФУНКЦИЯ ДЛЯ БЕСКОНЕЧНОЙ ЗАГРУЗКИ
  const handlePaid = () => {
    setIsSubmitting(true);
    // Ничего не делаем, просто оставляем крутиться спиннер
  };

  return (
    <div style={st.page}>
      <div style={st.grid}>
        <div style={st.header}>
          <h1 style={st.title}>Пополнение баланса</h1>
          <p style={st.balanceLabel}>Текущий баланс</p>
          <p style={st.balanceValue}>{formatMoney(balance)}</p>
        </div>

        <div className="ios-card" style={st.card}>
          <label style={st.label} htmlFor="deposit-amount">
            Сумма пополнения
          </label>
          <input
            id="deposit-amount"
            type="text"
            inputMode="numeric"
            placeholder="Введите сумму, ₽"
            value={amount}
            onChange={onAmountChange}
            style={st.input}
            disabled={isSubmitting}
          />
          <div style={st.quickRow}>
            {QUICK_AMOUNTS.map((v) => (
              <RippleButton
                key={v}
                type="button"
                style={st.quickBtn(numericAmount === v)}
                onClick={() => setAmount(String(v))}
                disabled={isSubmitting}
              >
                {v.toLocaleString("ru-RU")} ₽
              </RippleButton>
            ))}
          </div>
        </div>

        <div style={st.sideCol}>
          <RippleButton
            className="btn-ios btn-blue"
            style={{
              ...st.mainBtn,
              opacity: canSubmit && !isSubmitting ? 1 : 0.5,
              cursor: canSubmit && !isSubmitting ? "pointer" : "not-allowed",
            }}
            disabled={!canSubmit || isSubmitting}
            onClick={() => setStep("banks")}
          >
            Перевести
          </RippleButton>

          <div className="ios-card" style={st.card}>
            <h2 style={st.infoTitle}>Как пополнить</h2>
            <ol style={st.infoList}>
              {STEPS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {step && (
        <div
          style={st.overlay}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isSubmitting) closeModal();
          }}
        >
          <div
            className="ios-card"
            style={st.sheet}
            role="dialog"
            aria-modal="true"
          >
            {step === "banks" && (
              <>
                <div style={st.sheetHead}>
                  <h2 style={st.sheetTitle}>Выберите банк для перевода</h2>
                  <button
                    type="button"
                    style={st.closeBtn}
                    onClick={closeModal}
                    aria-label="Закрыть"
                  >
                    ×
                  </button>
                </div>
                <div style={st.bankGrid}>
                  {BANKS.map((b) => (
                    <RippleButton
                      key={b.id}
                      type="button"
                      style={st.bankTile}
                      onClick={() => pickBank(b)}
                    >
                      <span style={st.bankLogo(b)}>{b.letter}</span>
                      {b.name}
                    </RippleButton>
                  ))}
                </div>
              </>
            )}

            {step === "details" && bank && (
              <>
                <div style={st.sheetHead}>
                  <h2 style={st.sheetTitle}>Перевод через {bank.name}</h2>
                  <button
                    type="button"
                    style={st.closeBtn}
                    onClick={closeModal}
                    aria-label="Закрыть"
                    disabled={isSubmitting}
                  >
                    ×
                  </button>
                </div>

                <div style={st.amountBox}>
                  <p style={st.amountValue}>{formatMoney(numericAmount)}</p>
                  <p style={st.amountHint}>Сумма к переводу</p>
                </div>

                <div style={st.reqGrid}>
                  <CopyBox label="Номер телефона" value={PHONE} st={st} />
                  <CopyBox label="Номер карты" value={CARD} st={st} />
                </div>

                <p style={st.note}>
                  Переведите точную сумму и нажмите «Я оплатил». Деньги
                  зачислятся в течение 5 минут.
                </p>

                {isSubmitting ? (
                  <div style={{ textAlign: 'center', padding: '20px 0' }}>
                    <div style={{ margin: '0 auto 16px', border: '3px solid rgba(255,255,255,0.1)', borderTop: '3px solid #3b82f6', borderRadius: '50%', width: '32px', height: '32px', animation: 'spin 1s linear infinite' }}></div>
                    <p style={{ fontSize: '15px', fontWeight: 600, color: '#fff' }}>Проверка платежа...</p>
                    <p style={{ fontSize: '13px', color: '#9aa3b5' }}>Пожалуйста, не закрывайте приложение.</p>
                  </div>
                ) : (
                  <>
                    <RippleButton
                      className="btn-ios btn-blue"
                      style={st.mainBtn}
                      onClick={handlePaid}
                    >
                      Я оплатил
                    </RippleButton>
                    <button
                      type="button"
                      style={st.backLink}
                      onClick={() => setStep("banks")}
                    >
                      Выбрать другой банк
                    </button>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function DepositSuccessPage({ navigate = defaultNavigate }) {
  const isDesktop = useIsDesktop();
  const st = getStyles(isDesktop);

  return (
    <div style={st.successWrap}>
      <div className="ios-card" style={st.successCard}>
        <div style={st.successIcon}>✓</div>
        <h1 style={{ ...st.title, marginBottom: 10 }}>
          Заявка на пополнение создана
        </h1>
        <p style={{ opacity: 0.7, fontSize: 16, margin: "0 0 28px" }}>
          Ожидайте зачисления.
        </p>
        <RippleButton
          className="btn-ios btn-blue"
          style={st.mainBtn}
          onClick={() => navigate("/")}
        >
          На главную
        </RippleButton>
      </div>
    </div>
  );
}
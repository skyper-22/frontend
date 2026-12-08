const STEPS = [
  { key: "CREATED", label: "Открыта" },
  { key: "FUNDED", label: "В холде" },
  { key: "DELIVERED", label: "Передано" },
  { key: "CONFIRMED", label: "Готово" },
];

export default function DealStepper({ status }) {
  if (["DISPUTED", "REFUNDED", "CANCELLED"].includes(status)) {
    return (
      <div className="card" style={{ marginBottom: 14 }}>
        <span className={`status-pill ${status}`}>{statusLabel(status)}</span>
      </div>
    );
  }

  const currentIndex = STEPS.findIndex((s) => s.key === status);

  return (
    <div className="stepper">
      {STEPS.map((step, i) => (
        <div
          key={step.key}
          className={`step ${i < currentIndex ? "done" : ""} ${i === currentIndex ? "current" : ""}`}
        >
          <div className="step-line" />
          <div className="step-dot" />
          <div className="step-label">{step.label}</div>
        </div>
      ))}
    </div>
  );
}

export function statusLabel(status) {
  const map = {
    CREATED: "Сделка открыта",
    FUNDED: "Оплата в холде",
    DELIVERED: "Аккаунт передан",
    CONFIRMED: "Завершена",
    DISPUTED: "Спор открыт",
    REFUNDED: "Возврат покупателю",
    CANCELLED: "Отменена",
  };
  return map[status] || status;
}

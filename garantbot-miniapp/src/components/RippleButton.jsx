import React, { useRef, useState, useCallback, useEffect } from "react";

const KEYFRAMES_ID = "ripple-button-keyframes";
const KEYFRAMES_CSS = `
@keyframes ripple-expand {
  0%   { transform: scale(0); opacity: 0.35; }
  100% { transform: scale(1); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ripple-btn-circle { animation-duration: 1ms !important; }
}
`;

/**
 * Универсальная кнопка с эффектом Material Ripple.
 *
 * <RippleButton className="btn-ios btn-blue" onClick={...}>Текст</RippleButton>
 *
 * Принимает любые props обычной <button> (type, disabled, style, onClick и т.д.).
 * Для другого тега: <RippleButton as="a" href="...">.
 */
const RippleButton = React.forwardRef(function RippleButton(
  {
    as: Tag = "button",
    className = "",
    style,
    children,
    onMouseDown,
    onTouchStart,
    rippleColor = "rgba(255, 255, 255, 0.35)",
    disabled,
    ...rest
  },
  forwardedRef
) {
  const innerRef = useRef(null);
  const lastTouchRef = useRef(0);
  const idRef = useRef(0);
  const [ripples, setRipples] = useState([]);

  // Один раз добавляем keyframes в <head>
  useEffect(() => {
    if (document.getElementById(KEYFRAMES_ID)) return;
    const el = document.createElement("style");
    el.id = KEYFRAMES_ID;
    el.textContent = KEYFRAMES_CSS;
    document.head.appendChild(el);
  }, []);

  const setRefs = useCallback(
    (node) => {
      innerRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );

  const spawn = useCallback((clientX, clientY) => {
    const node = innerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Радиус до самого дальнего угла, чтобы круг гарантированно закрыл всю кнопку
    const radius = Math.hypot(
      Math.max(x, rect.width - x),
      Math.max(y, rect.height - y)
    );

    const id = ++idRef.current;
    setRipples((prev) => [...prev, { id, x, y, size: radius * 2 }]);
  }, []);

  const handleMouseDown = (e) => {
    if (onMouseDown) onMouseDown(e);
    if (disabled) return;
    // После touch браузер эмулирует mousedown — игнорируем дубль
    if (Date.now() - lastTouchRef.current < 700) return;
    spawn(e.clientX, e.clientY);
  };

  const handleTouchStart = (e) => {
    if (onTouchStart) onTouchStart(e);
    if (disabled) return;
    lastTouchRef.current = Date.now();
    const t = e.touches && e.touches[0];
    if (t) spawn(t.clientX, t.clientY);
  };

  const removeRipple = (id) =>
    setRipples((prev) => prev.filter((r) => r.id !== id));

  return (
    <Tag
      ref={setRefs}
      className={className}
      disabled={Tag === "button" ? disabled : undefined}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      style={{
        position: "relative",
        overflow: "hidden",
        WebkitTapHighlightColor: "transparent",
        ...style,
      }}
      {...rest}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple-btn-circle"
          aria-hidden="true"
          onAnimationEnd={() => removeRipple(r.id)}
          style={{
            position: "absolute",
            left: r.x - r.size / 2,
            top: r.y - r.size / 2,
            width: r.size,
            height: r.size,
            borderRadius: "50%",
            background: rippleColor,
            pointerEvents: "none",
            transform: "scale(0)",
            animation: "ripple-expand 600ms ease-out forwards",
          }}
        />
      ))}
    </Tag>
  );
});

export default RippleButton;
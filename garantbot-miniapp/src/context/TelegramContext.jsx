import { createContext, useContext, useEffect, useState } from "react";

const TelegramContext = createContext({ tg: null, telegramUser: null, inTelegram: false });

export function TelegramProvider({ children }) {
  const [tg, setTg] = useState(null);
  const [telegramUser, setTelegramUser] = useState(null);

  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    if (!webApp) return; // running outside Telegram (e.g. plain browser during dev)

    webApp.ready();
    webApp.expand();
    setTg(webApp);
    setTelegramUser(webApp.initDataUnsafe?.user || null);
  }, []);

  return (
    <TelegramContext.Provider value={{ tg, telegramUser, inTelegram: Boolean(tg) }}>
      {children}
    </TelegramContext.Provider>
  );
}

export function useTelegram() {
  return useContext(TelegramContext);
}

import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { TelegramProvider } from "./context/TelegramContext.jsx";
import "./styles.css";

// HashRouter: Telegram Mini Apps are served from a static path and a plain
// BrowserRouter's history routes 404 inside Telegram's in-app browser.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <TelegramProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </TelegramProvider>
    </HashRouter>
  </React.StrictMode>
);

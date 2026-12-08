import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import TopBar from "./components/TopBar.jsx";
import BottomNav from "./components/BottomNav.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import ListingDetailPage from "./pages/ListingDetailPage.jsx";
import CreateListingPage from "./pages/CreateListingPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import DealPage from "./pages/DealPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import DepositPage, { DepositSuccessPage } from "./pages/DepositPage.jsx"; // <--- ДОБАВИЛИ
import { useAuth } from "./context/AuthContext.jsx";

export default function App() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate(); // <--- ДОБАВИЛИ ДЛЯ ПЕРЕХОДА

  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  return (
    <div className="app-shell">
      {!isAuthPage && <TopBar />}
      
      <Routes>
        <Route path="/" element={user ? <CatalogPage /> : <Navigate to="/login" replace />} />
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage />} />
        <Route path="/register" element={user ? <Navigate to="/" replace /> : <RegisterPage />} />
        <Route path="/listings/:id" element={<ListingDetailPage />} />
        <Route path="/create" element={<ProtectedRoute><CreateListingPage /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/deals/:id" element={<ProtectedRoute><DealPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        
        {/* --- НОВЫЕ РОУТЫ ДЛЯ ПОПОЛНЕНИЯ --- */}
        <Route path="/deposit" element={<ProtectedRoute><DepositPage balance={user?.balance || 0} navigate={navigate} /></ProtectedRoute>} />
        <Route path="/deposit/success" element={<ProtectedRoute><DepositSuccessPage navigate={navigate} /></ProtectedRoute>} />
      </Routes>

      {!isAuthPage && user && <BottomNav />}
    </div>
  );
}
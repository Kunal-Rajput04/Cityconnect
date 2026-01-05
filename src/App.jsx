import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { ProviderAuthProvider } from "./context/ProviderAuthContext.jsx"; // 🆕 added

// Pages
import LandingPage from "./pages/LandingPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import StoresPage from "./pages/StoresPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";

// 🆕 New Provider Pages
import ProviderLogin from "./pages/ProviderLogin.jsx";
import ProviderSignup from "./pages/ProviderSignup.jsx";
import ProviderDashboard from "./pages/ProviderDashboard.jsx";

// -------- Protected Routes -------- //
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" />;
}

function AppContent() {
  return (
    <Routes>
      {/* ---------- User (Customer) Routes ---------- */}
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/services"
        element={
          <ProtectedRoute>
            <ServicesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/stores"
        element={
          <ProtectedRoute>
            <StoresPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      {/* ---------- Service Provider (Owner) Routes ---------- */}
      <Route path="/provider/login" element={<ProviderLogin />} />
      <Route path="/provider/signup" element={<ProviderSignup />} />
      <Route path="/provider/dashboard" element={<ProviderDashboard />} />
    </Routes>
  );
}

function App() {
  return (
    // Wrap both contexts so both User and Provider have global state
    <AuthProvider>
      <ProviderAuthProvider>
        <AppContent />
      </ProviderAuthProvider>
    </AuthProvider>
  );
}

export default App;

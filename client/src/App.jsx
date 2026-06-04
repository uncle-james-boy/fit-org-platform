import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Import Pages
import Home from './pages/Home';
import About from './pages/About';
import Athletes from './pages/Athletes';
import Login from './pages/Login';
import Register from './pages/Register';

// Import Layout
import Layout from './layout/Layout';

// 🛡️ Protected Route Component (Hides pages if not logged in)
function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();
  
  if (loading) return <div className="text-white p-10">Loading...</div>;
  if (!token) return <Navigate to="/login" replace />; // Redirect to login if no token
  
  return children;
}

function AppRoutes() {
  const { token } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        
        {/* Public Auth Pages (Only show if NOT logged in) */}
        <Route path="login" element={token ? <Navigate to="/" /> : <Login />} />
        <Route path="register" element={token ? <Navigate to="/" /> : <Register />} />
        
        {/* Protected Page (Only logged-in users can add athletes) */}
        <Route path="athletes" element={
          <ProtectedRoute>
            <Athletes />
          </ProtectedRoute>
        } /> 
      </Route>
    </Routes>
  );
}

// ✅ FIXED: Removed the extra <Router> wrapper
export default function App() {
  return <AppRoutes />;
}
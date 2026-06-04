import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold tracking-tighter">
          FIT<span className="text-emerald-500">ORG</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-slate-300 hover:text-emerald-500 transition font-medium">Home</Link>
          <Link to="/about" className="text-slate-300 hover:text-emerald-500 transition font-medium">About</Link>
          <Link to="/athletes" className="text-slate-300 hover:text-emerald-500 transition font-medium">Athletes</Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          {token ? (
            // If logged in: Show Logout button
            <button 
              onClick={handleLogout}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-2 rounded-lg transition border border-slate-700"
            >
              Logout
            </button>
          ) : (
            // If logged out: Show Login button
            <Link to="/login" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-5 py-2 rounded-lg transition shadow-lg shadow-emerald-500/20">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
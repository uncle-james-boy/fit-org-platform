import { Link } from 'react-router-dom';

export default function Navbar() {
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
          <Link to="/events" className="text-slate-300 hover:text-emerald-500 transition font-medium">Events</Link>
        </div>

        {/* CTA Button */}
        <Link to="/contact" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-5 py-2 rounded-lg transition shadow-lg shadow-emerald-500/20">
          Join Now
        </Link>
      </div>
    </nav>
  );
}
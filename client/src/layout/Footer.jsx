export default function Footer() {
    return (
      <footer className="bg-slate-900 border-t border-slate-800 py-8 px-6 mt-auto">
        <div className="max-w-7xl mx-auto text-center text-slate-500 text-sm">
          <p className="font-bold text-slate-300 mb-2">FIT<span className="text-emerald-500">ORG</span> Platform</p>
          <p>&copy; {new Date().getFullYear()} Fitness Organization. Engineered for scale.</p>
        </div>
      </footer>
    );m
  }
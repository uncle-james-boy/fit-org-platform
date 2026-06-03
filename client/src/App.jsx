import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Athletes from './pages/Athletes'; // ← Make sure this import exists!
import Layout from './layout/Layout';

function App() {
  return (
    <Router>
      <Routes>
        {/* Layout wraps all pages (Navbar + Footer) */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="athletes" element={<Athletes />} /> {/* ← This line is CRITICAL */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
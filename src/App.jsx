
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ROUTES } from './settings/routes';
import Header from './components/Header';
import Katalog from './pages/Katalog';
import Magazin from './pages/Magazin';
import Yangiliklar from './pages/Yangiliklar';
import Forum from './pages/Forum';
import Comparison from './pages/Comparison';
import Sevimlilar from './pages/Sevimlilar';
import Batafsil from './pages/Batafsil';
import Kirish from './pages/Kirish';






export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
  
      <div className="fixed inset-0 pointer-events-none z-40">
        <div className="absolute top-0 left-0 w-full h-1 rainbow-border"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 rainbow-border" style={{animationDirection: 'reverse'}}></div>
        <div className="absolute top-0 left-0 w-1 h-full rainbow-border"></div>
        <div className="absolute top-0 right-0 w-1 h-full rainbow-border" style={{animationDirection: 'reverse'}}></div>
      </div>


      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:scale-110 transition"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <div className="min-h-screen bg-white dark:bg-gray-900 relative z-10">
        <Header />
        <Routes>
          <Route path={ROUTES.HOME} element={<Katalog />} />
          <Route path={ROUTES.KATALOG} element={<Katalog />} />
          <Route path={ROUTES.MAGAZIN} element={<Magazin />} />
          <Route path={ROUTES.YANGILIKLAR} element={<Yangiliklar />} />
          <Route path={ROUTES.FORUM} element={<Forum />} />
          <Route path={ROUTES.COMPARISON} element={<Comparison />} />
          <Route path={ROUTES.SEVIMLILAR} element={<Sevimlilar />} />
          <Route path="/batafsil/:id" element={<Batafsil />} />
          <Route path="/kirish" element={<Kirish />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
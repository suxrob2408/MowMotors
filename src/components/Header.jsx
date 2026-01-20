// src/components/Header.jsx
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 py-2">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <img src="/logo.png" alt="MCGW Motors" className="h-7" />
        <nav className="flex space-x-4 text-gray-800 dark:text-gray-200 text-xs font-bold">
          <Link to="/katalog">Katalog</Link>
          <Link to="/magazin">Magazin</Link>
          <Link to="/yangiliklar">Yangiliklar</Link>
          <Link to="/forum">Forum</Link>
          <Link to="/comparison">Comparison</Link>
          {/* ❌ MENYUDAGI "Kirish" NI OLIB TASHLANG */}
          {/* <Link to="/kirish">Kirish →</Link> */}
        </nav>
        <div className="flex items-center space-x-3">
          <button onClick={() => alert('Qidiruv')} className="text-gray-600 dark:text-gray-300 text-lg">🔍</button>
          <Link to="/sevimlilar" className="text-gray-600 dark:text-gray-300 text-lg">❤️</Link>
          <button onClick={() => alert('Profil')} className="text-gray-600 dark:text-gray-300 text-lg">👤</button>
          {/* ✅ FAQAT BIR TA KIRISH TUGMASI — QIZIL TUGMA */}
          <Link
            to="/kirish"
            className="bg-red-600 dark:bg-red-700 text-white px-4 py-1.5 rounded text-xs font-bold"
          >
            Kirish →
          </Link>
        </div>
      </div>
    </header>
  );
}
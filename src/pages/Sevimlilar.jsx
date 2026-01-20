
import { Link } from 'react-router-dom';
import { ROUTES } from '../settings/routes';

export default function Sevimlilar() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow flex flex-col items-center justify-center px-4 text-center py-16">
        <div className="max-w-md">
          <h1 className="text-3xl font-bold text-black dark:text-white mb-4">
            Sevimli mahsulotlar hozircha yo‘q
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Mahsulot va avtomobil kartochkalaridagi yurakcha belgisini bosish orqali bu yerga ro‘yxat korinishida yig‘ib borishingiz mumkin.
          </p>
          <Link
            to={ROUTES.HOME}
            className="inline-block bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-3 rounded-full font-bold text-lg hover:from-red-700 hover:to-red-800 hover-glow shadow-lg"
          >
            Asosiy sahifaga o'tish
          </Link>
        </div>
      </main>
    </div>
  );
}
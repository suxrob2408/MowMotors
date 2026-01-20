// src/pages/Batafsil.jsx
import { useLocation } from 'react-router-dom';

export default function Batafsil() {
  const location = useLocation();
  const car = location.state?.car;

  if (!car) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600">❌ Avtomobil topilmadi</h1>
        <a href="/katalog" className="text-blue-600 hover:underline mt-4 inline-block">← Katalogga qaytish</a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2 p-6">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-64 object-contain"
              onError={(e) => e.target.src = '/card.png'}
            />
          </div>
          <div className="md:w-1/2 p-6">
            <h1 className="text-2xl font-bold text-black dark:text-white">{car.name}</h1>
            <p className="text-red-600 dark:text-red-400 text-xl font-semibold mt-2">{car.price}</p>
            
            <div className="mt-6 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">Dvigatel:</span>
                <span className="font-medium">{car.specs.engine}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">Quvvat:</span>
                <span className="font-medium">{car.specs.horsepower}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">Yoqilg‘i sarfi:</span>
                <span className="font-medium">{car.specs.fuel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">0-60 mph:</span>
                <span className="font-medium">{car.specs.acceleration}</span>
              </div>
            </div>

            <button
              onClick={() => alert('📞 Sotuvchi bilan bog‘lanish uchun qo‘ng‘iroq qiling!')}
              className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-bold"
            >
              📞 Sotib olish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
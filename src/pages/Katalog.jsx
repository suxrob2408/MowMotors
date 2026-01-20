
import { useState } from 'react';

export default function Katalog() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedCar, setSelectedCar] = useState(null);


  const cars = [
    {
      id: 1,
      name: 'Lexus RX 350',
      price: '$48,200',
      image: '/lexus-rx.jpg', 
      specs: {
        engine: '3.5L V6',
        horsepower: '295 hp',
        fuel: '20/27 mpg',
        acceleration: '7.1 sec'
      }
    },
    {
      id: 2,
      name: 'BMW X5 xDrive30d',
      price: '$62,900',
      image: '/bmw-x5.jpg', 
      specs: {
        engine: '3.0L I6 Turbo',
        horsepower: '375 hp',
        fuel: '23/29 mpg',
        acceleration: '5.3 sec'
      }
    },
    {
      id: 3,
      name: 'Mercedes GLE 350',
      price: '$57,700',
      image: '/mercedes-gle.jpg', 
      specs: {
        engine: '2.0L I4 Turbo',
        horsepower: '255 hp',
        fuel: '22/29 mpg',
        acceleration: '6.8 sec'
      }
    },
    {
      id: 4,
      name: 'Audi Q7 45 TFSI',
      price: '$58,400',
      image: '/audi-q7.jpg',
      specs: {
        engine: '3.0L V6',
        horsepower: '335 hp',
        fuel: '20/26 mpg',
        acceleration: '5.7 sec'
      }
    },
    {
      id: 5,
      name: 'Volvo XC90 B6',
      price: '$55,300',
      image: '/volvo-xc90.jpg',
      specs: {
        engine: '2.0L I4 Turbo + Hybrid',
        horsepower: '295 hp',
        fuel: '25/27 mpg',
        acceleration: '6.5 sec'
      }
    },
    {
      id: 6,
      name: 'Genesis GV80 2.5T',
      price: '$53,800',
      image: '/genesis-gv80.jpg', 
      specs: {
        engine: '2.5L I4 Turbo',
        horsepower: '300 hp',
        fuel: '21/28 mpg',
        acceleration: '6.1 sec'
      }
    },
    {
      id: 7,
      name: 'Porsche Cayenne',
      price: '$79,200',
      image: '/card.jpg', 
      specs: {
        engine: '3.0L V6 Turbo',
        horsepower: '348 hp',
        fuel: '19/24 mpg',
        acceleration: '5.0 sec'
      }
    },
    {
      id: 8,
      name: 'Land Rover Range Rover',
      price: '$92,000',
      image: '/card.jpg',
      specs: {
        engine: '3.0L I6 Turbo + Hybrid',
        horsepower: '395 hp',
        fuel: '20/26 mpg',
        acceleration: '5.8 sec'
      }
    },
    {
      id: 9,
      name: 'Jaguar F-Pace',
      price: '$52,400',
      image: '/card.jpg',
      specs: {
        engine: '2.0L I4 Turbo',
        horsepower: '246 hp',
        fuel: '22/27 mpg',
        acceleration: '6.6 sec'
      }
    },
    {
      id: 10,
      name: 'Cadillac XT6',
      price: '$49,800',
      image: '/card.jpg',
      specs: {
        engine: '3.6L V6',
        horsepower: '310 hp',
        fuel: '19/26 mpg',
        acceleration: '7.2 sec'
      }
    },
    {
      id: 11,
      name: 'Lincoln Aviator',
      price: '$54,200',
      image: '/card.jpg',
      specs: {
        engine: '3.0L V6 Turbo',
        horsepower: '400 hp',
        fuel: '18/26 mpg',
        acceleration: '5.1 sec'
      }
    },
    {
      id: 12,
      name: 'Infiniti QX60',
      price: '$49,600',
      image: '/card.jpg',
      specs: {
        engine: '3.5L V6',
        horsepower: '295 hp',
        fuel: '21/26 mpg',
        acceleration: '7.0 sec'
      }
    }
  ];

  const toggleFavorite = (car) => {
    let newFavorites;
    if (favorites.some(fav => fav.id === car.id)) {
      newFavorites = favorites.filter(fav => fav.id !== car.id);
    } else {
      newFavorites = [...favorites, car];
    }
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const showDetails = (car) => {
    setSelectedCar(car);
  };

  const closeDetails = () => {
    setSelectedCar(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
   
      {selectedCar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full shadow-2xl">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-black dark:text-white">Batafsil</h2>
                <button
                  onClick={closeDetails}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
                >
                  &times;
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <img 
                    src={selectedCar.image}
                    alt={selectedCar.name}
                    className="w-full h-48 object-contain border dark:border-gray-700"
                    onError={(e) => e.target.src = '/card.jpg'} // fallback
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{selectedCar.name}</h3>
                  <p className="text-red-600 dark:text-red-400 font-semibold">{selectedCar.price}</p>
                  
                  <div className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700 dark:text-gray-300">Dvigatel:</span>
                      <span>{selectedCar.specs.engine}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700 dark:text-gray-300">Quvvat:</span>
                      <span>{selectedCar.specs.horsepower}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700 dark:text-gray-300">Yoqilg‘i:</span>
                      <span>{selectedCar.specs.fuel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700 dark:text-gray-300">0-60 mph:</span>
                      <span>{selectedCar.specs.acceleration}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => alert('📞 Sotuvchi bilan bog‘lanish!')}
                    className="mt-4 w-full bg-gradient-to-r from-green-600 to-emerald-700 text-white py-2 rounded font-bold"
                  >
                    📞 Sotib olish
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-black dark:text-white">Premium AVTO Katalogi</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          12 ta yuqori darajadagi avtomobilni solishtiring
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cars.map((car) => (
          <div key={car.id} className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
            <div className="p-3 bg-gray-50 dark:bg-gray-900">
              <img 
                src={car.image}
                alt={car.name}
                className="w-full h-40 object-contain"
                onError={(e) => e.target.src = '/card.jpg'}
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-sm">{car.name}</h3>
              <p className="text-red-600 dark:text-red-400 text-sm font-semibold mt-1">{car.price}</p>
              
              <div className="flex justify-between mt-3">
                <button
                  onClick={() => toggleFavorite(car)}
                  className={`text-lg ${
                    favorites.some(fav => fav.id === car.id)
                      ? 'text-red-500'
                      : 'text-gray-400'
                  }`}
                >
                  ❤️
                </button>
                <button
                  onClick={() => showDetails(car)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-bold"
                >
                  Batafsil
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
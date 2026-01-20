
import { useState } from 'react';

export default function Magazin() {
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  
  const products = [
    {
      id: 1,
      name: 'Avtomobil Ruli',
      price: '2,086,000 so‘m',
      image: '/steering.jpg',
      description: 'Original avtomobil ruli, charm qoplamali'
    },
    {
      id: 2,
      name: 'Lexus Yangi Model',
      price: '40,605 $',
      image: '/card.jpg',
      description: 'Lexus the 2024 NX, zamonaviy dizayn'
    },
    {
      id: 3,
      name: 'BMW X5 Faralari',
      price: '3,200,000 so‘m',
      image: '/card.jpg',
      description: 'LED faralar to‘plami'
    },
    {
      id: 4,
      name: 'Mercedes Salon Kit',
      price: '950,000 so‘m',
      image: '/logo.png',
      description: 'Salon uchun aksessuarlar'
    },
    {
      id: 5,
      name: 'Volvo Kamera Tizimi',
      price: '1,800,000 so‘m',
      image: '/card.jpg',
      description: '360° ko‘rish tizimi'
    },
    {
      id: 6,
      name: 'Genesis Suspensiya',
      price: '4,500,000 so‘m',
      image: '/card.png',
      description: 'Avtomatik balandlik sozlash'
    }
  ];

  const handleBuy = (product) => {
    setSelectedProduct(product);
    setShowCheckout(true);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    alert(`✅ Buyurtma muvaffaqiyatli qabul qilindi!\nMahsulot: ${selectedProduct.name}\nTo'lov amalga oshirildi.`);
    setShowCheckout(false);
  };


  if (showCheckout) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full shadow-2xl">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-black dark:text-white">To‘lov</h2>
              <button
                onClick={() => setShowCheckout(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
              >
                &times;
              </button>
            </div>

            <div className="mb-4 text-center">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-16 h-16 object-contain mx-auto"
                onError={(e) => e.target.src = '/volvo-xc90.jpg'}
              />
              <h3 className="font-bold mt-2">{selectedProduct.name}</h3>
              <p className="text-red-600 dark:text-red-400 font-semibold">{selectedProduct.price}</p>
            </div>

            <form onSubmit={handleCheckoutSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  required
                  placeholder="Ismingiz"
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  required
                  placeholder="Email"
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                />
              </div>

              <div className="mb-3">
                <input
                  type="tel"
                  required
                  placeholder="Telefon raqamingiz"
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                />
              </div>

              <div className="mb-4">
                <select
                  required
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                >
                  <option value="">To‘lov usuli</option>
                  <option value="click">Click</option>
                  <option value="payme">Payme</option>
                  <option value="uzcard">UzCard</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-700 text-white py-2 rounded font-bold"
              >
                ✅ To‘lovni amalga oshirish
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-black dark:text-white">Avto Mahsulotlar Do‘koni</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Sifatli va ishonchli avto qismlar
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl overflow-hidden shadow-lg hover-glow">
            <div className="p-4 bg-gray-50 dark:bg-gray-900">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-contain"
                onError={(e) => e.target.src = '/card.jpg'}
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{product.description}</p>
              <p className="text-green-600 dark:text-green-400 font-bold mt-2">{product.price}</p>
              <button
                onClick={() => handleBuy(product)}
                className="mt-3 w-full bg-green-600 dark:bg-green-700 text-white py-2 rounded font-bold hover:bg-green-700 dark:hover:bg-green-600"
              >
                💳 Sotib olish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
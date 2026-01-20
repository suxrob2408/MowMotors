
import { useState } from 'react';

export default function Yangiliklar() {
  const [selectedNews, setSelectedNews] = useState(null);

 
  const newsList = [
    {
      id: 1,
      title: "HiPhi liniyasida bo'ladigan 1300 ot kuchidan ortiq avtomobil 'Plan A' deb nomlanadi",
      date: "03.06.23",
      author: "MCGW Redaksiyasi",
      image: "/news1.png",
      content: "HiPhi standart 7200 kVt elektr motori orqali diqqatni tortadi. Ushbu avtomobil yengil va tezkor, shuningdek, qurilishda ham modern texnologiyalardan foydalanilgan. Shu sababli uning nomi 'Plan A' deb tanlandi."
    },
    {
      id: 2,
      title: "Lexus RX 2024-yilgi modeli chiqdi: zamonaviy dizayn va gibrid dvigatel",
      date: "15.05.23",
      author: "Avtomobil Eksperti",
      image: "/lexus-rx.jpg", 
      content: "Lexus RX 2024-yilgi modeli zamonaviy dizayn, 3.5L V6 gibrid dvigatel va Mark Levinson audio tizimi bilan chiqdi. Ushbu model 2024-yilda eng mashhur SUVlardan biri bo'ladi."
    },
    {
      id: 3,
      title: "BMW X5 xDrive30d: quvvatli va tejovchi",
      date: "22.04.23",
      author: "MCGW Redaksiyasi",
      image: "/bmw-x5.jpg", 
      content: "BMW X5 xDrive30d 3.0L I6 Turbo dvigateli bilan 375 ot kuchi va 369 lb-ft momentga ega. Ushbu model 23/29 mpg yoqilg'i sarfi bilan mashhur."
    },
    {
      id: 4,
      title: "Mercedes GLE 350: xavfsizlik va qulaylik",
      date: "10.04.23",
      author: "Avtomobil Tahlilchisi",
      image: "/mercedes-gle.jpg", 
      content: "Mercedes GLE 350 2.0L I4 Turbo dvigateli bilan 255 ot kuchiga ega. Ushbu model NHTSA tomonidan 5 yulduzli xavfsizlik reytingini olgan."
    },
    {
      id: 5,
      title: "Audi Q7 45 TFSI: premium SUV",
      date: "05.04.23",
      author: "MCGW Redaksiyasi",
      image: "/audi-q7.jpg", 
      content: "Audi Q7 45 TFSI 3.0L V6 dvigateli bilan 335 ot kuchiga ega. Ushbu model 20/26 mpg yoqilg'i sarfi va 5.7 sekundda 0-60 mph tezligiga erishadi."
    },
    {
      id: 6,
      title: "Volvo XC90 B6: gibridda mustahkamlik",
      date: "28.03.23",
      author: "Avtomobil Eksperti",
      image: "/volvo-xc90.jpg",
      content: "Volvo XC90 B6 2.0L I4 Turbo + Hybrid dvigateli bilan 295 ot kuchiga ega. Ushbu model 25/27 mpg yoqilg'i sarfi va 6.5 sekundda 0-60 mph tezligiga erishadi."
    }
  ];

  const showDetails = (news) => {
    setSelectedNews(news);
  };

  const closeDetails = () => {
    setSelectedNews(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">

      {selectedNews && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full shadow-2xl">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-black dark:text-white">Yangilik</h2>
                <button
                  onClick={closeDetails}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
                >
                  &times;
                </button>
              </div>
              
              <div className="mb-4">
                <img 
                  src={selectedNews.image}
                  alt={selectedNews.title}
                  className="w-full h-48 object-contain border dark:border-gray-700"
                  onError={(e) => e.target.src = '/card.jpg'} // fallback
                />
              </div>
              
              <h3 className="text-lg font-bold">{selectedNews.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                {selectedNews.date} | {selectedNews.author}
              </p>
              
              <div className="mt-4 text-sm leading-relaxed">
                {selectedNews.content}
              </div>
              
              <button
                onClick={() => alert('📞 Bu yangilik haqida savol bering!')}
                className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-bold"
              >
                📞 Savol berish
              </button>
            </div>
          </div>
        </div>
      )}

    
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-black dark:text-white">Yangiliklar</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Avtomobil sohasidagi eng so'nggi yangiliklar
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsList.map((news) => (
          <div key={news.id} className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
            <div className="p-3 bg-gray-50 dark:bg-gray-900">
              <img 
                src={news.image}
                alt={news.title}
                className="w-full h-40 object-contain"
                onError={(e) => e.target.src = '/card.jpg'}
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-sm">{news.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-xs mt-1">
                {news.date} | {news.author}
              </p>
              <button
                onClick={() => showDetails(news)}
                className="mt-3 w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-1 rounded text-xs font-bold"
              >
                Batafsil →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
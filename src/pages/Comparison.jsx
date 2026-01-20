
import { useState } from 'react';

export default function Comparison() {
  const [selectedModels, setSelectedModels] = useState([
    { id: 1, name: 'Lexus RX 350', price: '$48,200', image: '/lexus-rx.jpg' },
    { id: 2, name: 'BMW X5 xDrive30d', price: '$62,900', image: '/bmw-x5.jpg' },
    { id: 3, name: 'Mercedes GLE 350', price: '$57,700', image: '/mercedes-gle.jpg' }
  ]);

  const allModels = [
    { id: 1, name: 'Lexus RX 350', price: '$48,200', image: '/lexus-rx.jpg' },
    { id: 2, name: 'BMW X5 xDrive30d', price: '$62,900', image: '/bmw-x5.jpg' },
    { id: 3, name: 'Mercedes GLE 350', price: '$57,700', image: '/mercedes-gle.jpg' },
    { id: 4, name: 'Audi Q7 45 TFSI', price: '$58,400', image: '/audi-q7.jpg' },
    { id: 5, name: 'Volvo XC90 B6', price: '$55,300', image: '/volvo-xc90.jpg' },
    { id: 6, name: 'Genesis GV80 2.5T', price: '$53,800', image: '/genesis-gv80.jpg' }
  ];

  const specifications = [
    { label: 'Engine', rx: '3.5L V6', bmw: '3.0L I6 Turbo', mercedes: '2.0L I4 Turbo' },
    { label: 'Horsepower', rx: '295 hp', bmw: '375 hp', mercedes: '255 hp' },
    { label: 'Torque', rx: '267 lb-ft', bmw: '369 lb-ft', mercedes: '273 lb-ft' },
    { label: '0-60 mph', rx: '7.1 sec', bmw: '5.3 sec', mercedes: '6.8 sec' },
    { label: 'Fuel Economy (City/Hwy)', rx: '20/27 mpg', bmw: '23/29 mpg', mercedes: '22/29 mpg' },
    { label: 'Cargo Space', rx: '32.7 cu ft', bmw: '33.9 cu ft', mercedes: '33.3 cu ft' },
    { label: 'Infotainment Screen', rx: '14.0"', bmw: '12.3"', mercedes: '12.3"' },
    { label: 'Safety Rating (NHTSA)', rx: '5 Stars', bmw: '5 Stars', mercedes: '5 Stars' },
    { label: 'Warranty', rx: '4 yr / 50k mi', bmw: '4 yr / 50k mi', mercedes: '4 yr / 50k mi' },
    { label: 'Ground Clearance', rx: '8.1 in', bmw: '8.7 in', mercedes: '7.9 in' }
  ];

  const handleModelSelect = (index, model) => {
    const newSelected = [...selectedModels];
    newSelected[index] = model;
    setSelectedModels(newSelected);
  };

  const showResult = () => {
    const bestModel = selectedModels.reduce((best, current) => {
      if (current.name.includes('BMW')) return current; // BMW eng tezkor
      if (current.name.includes('Lexus')) return current;
      return best;
    }, selectedModels[0]);

    alert(`✅ Mana natija!\n\nEng yaxshi tanlov: ${bestModel.name}\nNarxi: ${bestModel.price}\n\nBatafsil ma'lumot PDF sifatida yuklandi!`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
     
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-black dark:text-white">SUV Solishtirish</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Eng yaxshi premium SUV modellarini taqqoslang va o'zingizga mosini tanlang.
        </p>
      </div>

  
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {selectedModels.map((model, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl p-4 shadow-lg">
            <div className="relative mb-4">
              <img
                src={model.image}
                alt={model.name}
                className="w-full h-32 object-contain"
                onError={(e) => {
                  e.target.src = '/card.jpg';
                }}
              />
            </div>
            <h3 className="font-bold text-lg text-center">{model.name}</h3>
            <p className="text-red-600 dark:text-red-400 text-center font-semibold">{model.price}</p>
            
            <select
              value={model.id}
              onChange={(e) => {
                const newModel = allModels.find(m => m.id === parseInt(e.target.value));
                handleModelSelect(index, newModel);
              }}
              className="w-full mt-3 p-2 border dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-black dark:text-white"
            >
              {allModels.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      
      <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl overflow-hidden shadow-lg">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="text-left p-4 font-bold text-black dark:text-white">Xususiyatlar</th>
              <th className="text-center p-4 font-bold text-black dark:text-white">{selectedModels[0].name}</th>
              <th className="text-center p-4 font-bold text-black dark:text-white">{selectedModels[1].name}</th>
              <th className="text-center p-4 font-bold text-black dark:text-white">{selectedModels[2].name}</th>
            </tr>
          </thead>
          <tbody>
            {specifications.map((spec, idx) => (
              <tr key={idx} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750">
                <td className="p-4 font-medium text-black dark:text-white">{spec.label}</td>
                <td className="p-4 text-center text-gray-700 dark:text-gray-300">{spec.rx}</td>
                <td className="p-4 text-center text-gray-700 dark:text-gray-300">{spec.bmw}</td>
                <td className="p-4 text-center text-gray-700 dark:text-gray-300">{spec.mercedes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

     
      <div className="text-center mt-8">
        <button
          onClick={showResult} 
          className="bg-gradient-to-r from-green-600 to-emerald-700 text-white px-8 py-3 rounded-full font-bold text-lg hover:from-green-700 hover:to-emerald-800 hover-glow shadow-lg"
        >
          📊 Natijani Ko'rish
        </button>
      </div>
    </div>
  );
}
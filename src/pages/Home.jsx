export default function Home() {
  return (
    <div>
     
      <div className="relative w-full h-80">
        <img src="/public/lexus.png" alt="Lexus" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
          <div className="text-white text-center px-4">
            <h1 className="text-3xl font-bold">Lexus TX 500-h</h1>
            <button
              onClick={() => alert('Batafsil')}
              className="mt-4 bg-red-600 text-white px-4 py-1.5 rounded text-xs font-bold"
            >
              Batafsil info
            </button>
          </div>
        </div>
      </div>

    
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Array(6).fill().map((_, i) => (
            <div key={i} className="bg-white border rounded-lg overflow-hidden shadow-sm relative">
              <img
                src="/public/card.jpg"  
                alt="Avtomobil"
                className="w-full h-36 object-cover"
              />
              <div className="p-3">
                <h3 className="font-bold text-sm">Lexus the 2024 NX</h3>
                <p className="text-red-600 text-xs mt-1">Start $40,605</p>
                <button className="mt-2 w-full bg-red-600 text-white py-1 rounded text-xs font-bold">
                  ➜
                </button>
              </div>
              <div className="absolute top-1 right-1">
                <button onClick={() => alert('Sevimli')} className="text-gray-500 text-xs">❤️</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
// src/pages/Profil.jsx
import { useState, useEffect } from 'react';

export default function Profil() {
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    birthDate: '',
    carModel: ''
  });

  const [isEditing, setIsEditing] = useState(false);

  // LocalStoragedan ma'lumotlarni yuklash
  useEffect(() => {
    const savedUser = localStorage.getItem('userProfile');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Ma'lumotlarni saqlash
  const handleSave = () => {
    localStorage.setItem('userProfile', JSON.stringify(user));
    setIsEditing(false);
    alert('✅ Profil muvaffaqiyatli yangilandi!');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-lg p-6">
          {/* Sarlavha */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-black dark:text-white">Mening Profilim</h1>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
              >
                ✏️ Tahrirlash
              </button>
            ) : (
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium"
              >
                💾 Saqlash
              </button>
            )}
          </div>

          {/* Profil ma'lumotlari */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ism */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Ism va familiya
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                  placeholder="Ismingizni kiriting"
                />
              ) : (
                <p className="p-2 bg-gray-50 dark:bg-gray-700 rounded text-black dark:text-white">
                  {user.name || 'Kiritilmagan'}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email manzil
              </label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                  placeholder="email@example.com"
                />
              ) : (
                <p className="p-2 bg-gray-50 dark:bg-gray-700 rounded text-black dark:text-white">
                  {user.email || 'Kiritilmagan'}
                </p>
              )}
            </div>

            {/* Telefon */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Telefon raqam
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone"
                  value={user.phone}
                  onChange={handleChange}
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                  placeholder="+998 XX XXX XX XX"
                />
              ) : (
                <p className="p-2 bg-gray-50 dark:bg-gray-700 rounded text-black dark:text-white">
                  {user.phone || 'Kiritilmagan'}
                </p>
              )}
            </div>

            {/* Manzil */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Manzil
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="address"
                  value={user.address}
                  onChange={handleChange}
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                  placeholder="Shahar, ko'cha, uy"
                />
              ) : (
                <p className="p-2 bg-gray-50 dark:bg-gray-700 rounded text-black dark:text-white">
                  {user.address || 'Kiritilmagan'}
                </p>
              )}
            </div>

            {/* Tug'ilgan sana */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Tug'ilgan sana
              </label>
              {isEditing ? (
                <input
                  type="date"
                  name="birthDate"
                  value={user.birthDate}
                  onChange={handleChange}
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                />
              ) : (
                <p className="p-2 bg-gray-50 dark:bg-gray-700 rounded text-black dark:text-white">
                  {user.birthDate || 'Kiritilmagan'}
                </p>
              )}
            </div>

            {/* Avtomobil modeli */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Avtomobil modeli
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="carModel"
                  value={user.carModel}
                  onChange={handleChange}
                  className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
                  placeholder="Masalan: Lexus RX 350"
                />
              ) : (
                <p className="p-2 bg-gray-50 dark:bg-gray-700 rounded text-black dark:text-white">
                  {user.carModel || 'Kiritilmagan'}
                </p>
              )}
            </div>
          </div>

          {/* Qo'shimcha tugmalar */}
          {isEditing && (
            <div className="mt-6 flex space-x-3">
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium"
              >
                ❌ Bekor qilish
              </button>
            </div>
          )}

          {/* Hisobni o'chirish */}
          <div className="mt-8 pt-6 border-t dark:border-gray-700">
            <button
              onClick={() => {
                if (confirm('⚠️ Hisobingizni o\'chirishni xohlaysizmi? Barcha ma\'lumotlar yo\'qoladi.')) {
                  localStorage.removeItem('userProfile');
                  setUser({
                    name: '',
                    email: '',
                    phone: '',
                    address: '',
                    birthDate: '',
                    carModel: ''
                  });
                  alert('🗑️ Hisob o\'chirildi.');
                }
              }}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium"
            >
              🗑️ Hisobni o'chirish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
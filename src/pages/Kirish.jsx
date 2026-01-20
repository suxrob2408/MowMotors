
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Kirish() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

 
  useEffect(() => {
    const savedEmail = localStorage.getItem('savedEmail');
    const savedPassword = localStorage.getItem('savedPassword');
    const savedRemember = localStorage.getItem('rememberMe') === 'true';

    if (savedRemember && savedEmail && savedPassword) {
      setFormData({ email: savedEmail, password: savedPassword });
      setRememberMe(true);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');


    const validEmail = 'user@example.com';
    const validPassword = '123456';

    if (formData.email === validEmail && formData.password === validPassword) {
      if (rememberMe) {
        localStorage.setItem('savedEmail', formData.email);
        localStorage.setItem('savedPassword', formData.password);
        localStorage.setItem('rememberMe', 'true');
      } else {
        localStorage.removeItem('savedEmail');
        localStorage.removeItem('savedPassword');
        localStorage.removeItem('rememberMe');
      }

  
      localStorage.setItem('isLoggedIn', 'true');
      alert('✅ Muvaffaqiyatli kirdingiz!');
      navigate('/'); 
    } else {
      setError('❌ Email yoki parol noto‘g‘ri');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-lg p-6 max-w-md w-full">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-black dark:text-white">Kirish</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Hisobingizga kirish uchun ma'lumotlarni kiriting
          </p>
        </div>

        {error && (
          <div className="mb-4 p-2 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 rounded text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email manzil
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
              placeholder="email@example.com"
            />
          </div>

       
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Parol
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full p-2 border dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
              placeholder="••••••••"
            />
          </div>

          
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="remember" className="text-sm text-gray-700 dark:text-gray-300">
              Meni eslab qol
            </label>
          </div>

          
          <div className="mb-6">
            <button
              type="button"
              onClick={() => alert('📧 Parolni tiklash uchun elektron pochta yuborildi!')}
              className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Parolni unutdingizmi?
            </button>
          </div>

      
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-2 rounded-lg font-bold hover:from-red-700 hover:to-red-800"
          >
            Kirish →
          </button>
        </form>

      
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Hisobingiz yo'qmi?{' '}
            <button
              onClick={() => alert('🆕 Ro\'yxatdan o\'tish hali qo\'shilmagan')}
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Ro'yxatdan o'tish
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
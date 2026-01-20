import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Forum() {
  const { t } = useTranslation();
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      alert(`Sharh yuborildi:\n"${comment}"`);
      setComment('');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <article className="bg-white dark:bg-gray-800 border-2 border-red-500 dark:border-red-600 rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-black dark:text-white mb-6">
          {t('forum_sarlavha')}
        </h1>
        <p className="text-black dark:text-white text-lg mb-6">
          Salom, hurmatli avtomobildan foydaluvchilar! Bugun biz siz bilan birgalikda 
          <strong>Lexus TX 500-h</strong> modelini chuqurroq tahlil qilamiz...
        </p>

        <form onSubmit={handleSubmit}>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t('yuborish')}
            className="w-full p-3 border dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-black dark:text-white"
            rows="3"
          ></textarea>
          <button
            type="submit"
            className="mt-2 bg-red-600 dark:bg-red-700 text-white px-4 py-2 rounded text-sm font-bold"
          >
            {t('yuborish')}
          </button>
        </form>
      </article>
    </div>
  );
}
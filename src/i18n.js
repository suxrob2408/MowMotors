
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      katalog: "Catalog",
      magazin: "Shop",
      yangiliklar: "News",
      forum: "Forum",
      comparison: "Comparison",
      sevimli: "Favorites",
      qidiruv: "Search",
      profil: "Profile",
      kirish: "Login →",
      asosiy_sahifa: "Go to main page",
      sevimli_bosh: "No favorite items yet",
      sevimli_tushuntiruv: "Add products and cars to favorites by clicking the heart icon on their cards.",
    }
  },
  uz: {
    translation: {
      katalog: "Katalog",
      magazin: "Magazin",
      yangiliklar: "Yangiliklar",
      forum: "Forum",
      comparison: "Solishtirish",
      sevimli: "Sevimli",
      qidiruv: "Qidiruv",
      profil: "Profil",
      kirish: "Kirish →",
      asosiy_sahifa: "Asosiy sahifaga o'tish",
      sevimli_bosh: "Sevimli mahsulotlar hozircha yo‘q",
      sevimli_tushuntiruv: "Mahsulot va avtomobil kartochkalaridagi yurakcha belgisini bosish orqali bu yerga ro‘yxat korinishida yig‘ib borishingiz mumkin.",
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'uz',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
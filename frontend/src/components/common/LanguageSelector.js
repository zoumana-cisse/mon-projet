import React from 'react';
import { setLanguage, getCurrentLanguage } from '../../utils/i18n';

const LanguageSelector = () => {
  const currentLang = getCurrentLanguage();

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    window.location.reload(); // Recharger pour appliquer les changements
  };

  return (
    <div className="language-selector">
      <select 
        value={currentLang} 
        onChange={(e) => handleLanguageChange(e.target.value)}
        className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-africa-gold"
      >
        <option value="fr">🇫🇷 Français</option>
        <option value="en">🇬🇧 English</option>
      </select>
    </div>
  );
};

export default LanguageSelector;

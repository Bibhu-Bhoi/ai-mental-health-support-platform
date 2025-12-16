import en from './en.json';
import hi from './hi.json';
import other from './other-language.json';

const translations = {
    en,
    hi,
    other
};

let currentLang = 'en';

export const setLanguage = (lang) => {
    if (translations[lang]) {
        currentLang = lang;
    }
};

export const t = (key) => {
    return translations[currentLang][key] || key;
};

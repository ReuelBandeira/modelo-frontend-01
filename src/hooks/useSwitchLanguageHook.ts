import i18n from '@/i18n';

const useSwitchLanguage = () => {
  return {
    switchAllLanguages: (language: string) => i18n.changeLanguage(language),
  };
};

export default useSwitchLanguage;

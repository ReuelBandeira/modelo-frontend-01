import { UsFlagIcon } from '@/assets/icons/usFlag';
import brFlag from '@assets/icons/brFlag.svg';

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { FormControl, MenuItem, SelectChangeEvent } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useRemoteLanguage } from '@/hooks/useRemoteSwitchLanguage';
import useSwitchLanguage from '@/hooks/useSwitchLanguageHook';

import { Select } from './styles';

const LanguageSwitch: React.FC = () => {
  const { hook } = useRemoteLanguage();
  const { switchAllLanguages: switchAllLanguagesLocal } = useSwitchLanguage();
  const { switchAllLanguages } = hook;
  const { i18n } = useTranslation();
  const [switchAllLanguagesState, setSwitchAllLanguages] = useState<(lng: string) => void>(() => () => {
    console.warn('[MFE] Fallback: switchAllLanguages não está disponível.');
  });

  useEffect(() => {
    (async () => {
      try {
        const mod = await import(/* @vite-ignore */ 'core-frontend/hooks/useSwitchLanguageHook');
        const hook = mod.default;
        const { switchAllLanguages } = hook();
        setSwitchAllLanguages(() => switchAllLanguages);
      } catch (err) {
        console.warn('[MFE] Falha ao importar hook do core-frontend:', err);
      }
    })();
  }, []);

  const changeLanguage = (language: string) => {
    switchAllLanguagesState(language);
    switchAllLanguagesLocal(language);
    switchAllLanguages(language);
  };

  return (
    <FormControl fullWidth>
      <Select
        value={i18n.language}
        onChange={(e) => changeLanguage((e as SelectChangeEvent<string>).target.value)}
        IconComponent={KeyboardArrowDownIcon}
        MenuProps={{ slotProps: { paper: { id: 'switch-language-options' } } }}
      >
        <MenuItem value="pt-BR">
          <img src={brFlag} alt="Portuguese" style={{ width: 24, height: 16, marginRight: 8 }} />
          PT
        </MenuItem>
        <MenuItem value="en">
          <UsFlagIcon />
          EN
        </MenuItem>
      </Select>
    </FormControl>
  );
};

export default LanguageSwitch;

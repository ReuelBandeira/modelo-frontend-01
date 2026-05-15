import brFlag from '@assets/icons/brFlag.svg';
import { UsFlagIcon } from '@assets/icons/usFlag';
import { Box, FormControl, MenuItem, MenuProps, Select } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const MenuPropsStyles: Partial<MenuProps> = {
  slotProps: {
    paper: {
      sx: {
        width: '10px',
        backgroundColor: '#E7E7E7',
        color: '#3D3D3D',
        borderRadius: '6px',
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.16)',
        '& .MuiMenuItem-root': { padding: '.5rem', fontWeight: 700 },
      },
    },
  },
};

const LanguageSwitch: React.FC = () => {
  const { i18n } = useTranslation();
  const [switchAllLanguages, setSwitchAllLanguages] = useState<(lng: string) => void>(() => () => {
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

  const handleChange = (language: string) => {
    switchAllLanguages(language);
    i18n.changeLanguage(language).catch((error) => {
      console.error('Language change error:', error);
    });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '50%',
        p: 0,
        '&:hover': {
          backgroundColor: '#0000000F',
          borderRadius: 2,
        },
      }}
    >
      <FormControl fullWidth>
        <Select
          value={i18n.language}
          onChange={(e) => handleChange(e.target.value as string)}
          sx={{
            '& .MuiSelect-select': {
              padding: '8px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            },
            borderRadius: '6px',
            '.MuiOutlinedInput-notchedOutline': { border: 'none' },
            '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none' },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { border: 'none' },
          }}
          MenuProps={MenuPropsStyles}
        >
          <MenuItem value="pt-BR">
            <img src={brFlag} alt="Portuguese" style={{ width: 24, height: 16 }} />
            <span style={{ fontSize: '0.875rem', color: '#5D5D5D' }}>PT</span>
          </MenuItem>
          <MenuItem value="en">
            <UsFlagIcon />
            <span style={{ fontSize: '0.875rem', color: '#5D5D5D' }}>EN</span>
          </MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default LanguageSwitch;

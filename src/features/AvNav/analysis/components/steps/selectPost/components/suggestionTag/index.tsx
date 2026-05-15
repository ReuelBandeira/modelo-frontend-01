import { MiniAlertIcon } from '@/assets/icons/miniAlert';
import { SelectPostEnum } from '@/features/AvNav/enums/steps';
import { Box, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

type SuggestionTagProps = {
  workstationDesription: string;
  showTitle: boolean;
  showSubtitle: boolean
};

export const SuggestionTag = ({ workstationDesription, showTitle=true, showSubtitle=true }: SuggestionTagProps) => {
  const { t } = useTranslation();
  const theme = useTheme();
  return (
    <Box
      data-testid="suggestion-tag"
      sx={{
        display: 'flex',
        gap: '.5rem',
        background: theme.fill?.background,
        padding: '1rem',
        borderRadius: '8px',
        alignItems: 'center',
        border: `1px solid ${theme.palette.warning[900]}`,
        fontSize: '0.875rem',
        color: theme.palette.warning[900],
      }}
    >
      <MiniAlertIcon />
      <span style={{ fontWeight: 700 }}>{showTitle && t(SelectPostEnum.SuggestionTitle)}</span>          
        {workstationDesription} {
          showSubtitle && (t(SelectPostEnum.SuggestionSubtitle)) 
        }
       
    </Box>
  );
};

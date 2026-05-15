import { SelectPostEnum } from '@/features/AvNav/enums/steps';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

type BadgeProps = {
  bg: string;
  textColor: string;
  type: 'draft' | 'amplitude' | 'bottleneck';
};

export const Badge = ({ bg, textColor, type }: BadgeProps) => {
  const { t } = useTranslation();
  const textBadge = {
    draft: t(SelectPostEnum.BadgeDraft),
    amplitude: t(SelectPostEnum.BadgeAmplitude),
    bottleneck: t(SelectPostEnum.BadgeBottleneck),
  };
  return (
    <Box
      sx={{
        background: bg,
        color: textColor,
        fontSize: '.875rem',
        lineHeight: '130%',
        padding: '.13rem .75rem',
        borderRadius: '.625rem',
      }}
    >
      {textBadge[type]}
    </Box>
  );
};

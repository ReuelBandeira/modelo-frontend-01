// import { cardWorkstationEnum } from '@/features/DataCollection/enums/cards';
import { Stack, styled as styledMUI } from '@mui/material';
import { useTranslation } from 'react-i18next';

type Subtitle = {
  color: string | JSX.Element;
  text: string;
};

export interface SubtitlesProps {
  title: string;
  subtitles: Subtitle[];
}

const Texts = styledMUI('span')(({ theme }) => ({
  color: theme.palette.modal?.font,
}));

export function Subtitles({ title, subtitles }: SubtitlesProps) {
  const { t } = useTranslation();
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ fontFamily: 'Inter', fontSize: '0.875rem', alignItems: 'center' }}
    >
      <Texts>{t(title)} :</Texts>

      {subtitles.map((sub, index) => (
        <Stack
          key={index}
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ fontFamily: 'Inter', fontSize: '0.875rem' }}
        >
          {typeof sub.color === 'string' ? (
            <div
              style={{ width: '16px', height: '16px', background: sub.color, borderRadius: '50%' }}
            ></div>
          ) : (
            sub.color
          )}
          <Texts>{sub.text}</Texts>
        </Stack>
      ))}
    </Stack>
  );
}

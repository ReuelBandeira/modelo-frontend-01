import { Header } from '@/components/UI/Header';
import { Tag } from '@/components/UI/Tag';
import { HeaderEnum } from '@/features/AvNav/enums/headers';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { Box, Stack, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

type AvnavHeaderProps = {
  cronId: number;
  workDoc: string;
  lob: string;
  workstation?: string;
};

export const AvnavHeader = ({ cronId, workDoc, lob, workstation }: AvnavHeaderProps) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useSafeNavigate();
  const newLob = Number(lob)
  
  const colorLob = () => {
    let bg = '';
    let text = '';
    if (newLob < 75) {
      bg = '#C21D27';
      text = theme.palette.common.white;
    } else if (newLob < 85) {
      bg = '#FDB014';
      text = '#1F1F1F';
    } else {
      bg = '#0BC549';
      text = '#1F1F1F';
    }
    return {
      bg,
      text,
    };
  };
  return (
    <Header
      title={t(HeaderEnum.Projetc)}
      breadcrumbs={[
        {
          type: 'nav',
          title: t('collect.header.project'),
          href: '#',
          onClick: () => navigate(-1),
        },
        { type: 'current', title: t(HeaderEnum.Projetc) },
      ]}
    >
      <Box mt={2}>
        <Stack direction="row" spacing={1}>
          <>
            <Tag $mode="default" $size="fit-content">
              ID: {cronId}
            </Tag>
            <Tag $mode="default" $size="fit-content">
              IT: {workDoc}
            </Tag>
            <Tag
              $mode="default"
              $backgroundColor={colorLob().bg}
              $textColor={colorLob().text}
              $size="fit-content"
            >
              LOB: {lob}%
            </Tag>
            {workstation && (
              <Tag
                $mode="default"
                $backgroundColor="#0BC549"
                $textColor={theme.palette.extraNeutral['03']}
                $size="fit-content"
              >
                {workstation}
              </Tag>
            )}
          </>
        </Stack>
      </Box>
    </Header>
  );
};

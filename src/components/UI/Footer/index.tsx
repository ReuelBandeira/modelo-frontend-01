import { FooterEnum } from '@/enums';
import { Box, Container as Containerbase, styled, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { appVersion } from '@/version';
import { useQuery } from '@tanstack/react-query';
import { GetVersion } from '@/services/get-version';

const Container = styled(Containerbase)(({ theme }) => ({
  background: theme.palette.footer.background,
  padding: '0.76rem 0',
  margin: '0 !important',
  minWidth: '100%',
  position: 'relative',
}));

const Footer = () => {
  const { t } = useTranslation();

  const { data: resultVersion, isLoading } = useQuery({
    queryKey: ['Version-One'],
    queryFn: () => GetVersion()
  });

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'background.default',
        color: 'text.secondary',
      }}
    >
      <Container>
        <Typography variant="body2" component="p" align="center">
          {t(FooterEnum.Footer)}
        </Typography>

        <Box
          sx={{
            position: 'absolute',
            right: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        >
          <Typography component="p" sx={{ fontSize: '0.65rem' }}>
            Web Version: v{appVersion} - Api Version:{' '}
            {!isLoading && resultVersion && resultVersion.version}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;

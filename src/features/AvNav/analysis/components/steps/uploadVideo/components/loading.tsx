import { Backdrop, CircularProgress, Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

type LoadingProps = {
  open: boolean;
  progress?: number;
};

export function Loading({ open, progress }: LoadingProps) {
  // Verifica se existe um progresso numérico para mudar o estilo do componente
  const hasProgress = typeof progress === 'number';
  const {t} = useTranslation()

  return (
    <Backdrop
      open={open}
      sx={{
        color: '#fff',
        zIndex: (theme) => theme.zIndex.modal + 1,
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        {/* Círculo de Progresso */}
        <CircularProgress
          variant={hasProgress ? 'determinate' : 'indeterminate'}
          value={hasProgress ? progress : 0}
          size={60} // Aumentado para caber o texto dentro
        />

        {/* Texto da Porcentagem (Só aparece se houver progresso) */}
        {hasProgress && (
          <Box
            sx={{
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              position: 'absolute',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography
              variant="caption"
              component="div"
              sx={{ 
                color: '#fff', 
                fontWeight: 'bold', 
                fontSize: '1rem' 
              }}
            >
              {`${Math.round(progress)}%`}
            </Typography>
          </Box>
        )}
      </Box>

      {/* Texto auxiliar opcional */}
      {hasProgress && (
        <Typography variant="body2" sx={{ color: '#fff' }}>
          {t('avnav.videoUpload.upload')}
        </Typography>
      )}
    </Backdrop>
  );
}
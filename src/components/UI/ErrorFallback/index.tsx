import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { Box, Button, Container, Typography } from '@mui/material';
import React from 'react';

const ErrorFallback: React.FC = () => {
  const navigate = useSafeNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <Container
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        textAlign: 'center',
      }}
    >
      <Typography variant="h1" component="h1" gutterBottom>
        404
      </Typography>
      <Typography variant="h5" component="h2" gutterBottom>
        Oops! Página não encontrada.
      </Typography>
      <Typography variant="body1" gutterBottom>
        Parece que você se perdeu. Vamos te ajudar a voltar para a página inicial.
      </Typography>
      <Box mt={4}>
        <Button variant="contained" color="primary" onClick={handleGoHome} disableElevation>
          Voltar para Home
        </Button>
      </Box>
    </Container>
  );
};

export default ErrorFallback;

import { Header } from '@/components/Header';
import { Box, Grid2, Paper, Skeleton, Stack } from '@mui/material';
import { Container } from '../styles';

function HeaderSkeleton() {
  return (
    <Header.Container>
      <Header.About>
        <Header.ProjectName>
          <Skeleton animation="wave" width={'12.8rem'} height={'1.25rem'} />
        </Header.ProjectName>
        <Header.Title>
          <Skeleton animation="wave" width={'12.8rem'} height={'2.8rem'} />
        </Header.Title>
        <Stack direction="row" spacing={1}>
          {[...Array(3)].map((_, index) => (
            <Skeleton key={index} animation="wave" width={'8.18rem'} height={'2rem'} />
          ))}
        </Stack>
      </Header.About>
    </Header.Container>
  );
}

function FormSkeleton() {
  return (
    <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
      <Stack spacing={4}>
        <Skeleton animation="wave" width={'10.18rem'} height={'1.75rem'} />
        <Grid2 container spacing={4} sx={{ flexGrow: 1 }}>
          {[...Array(3)].map((_, index) => (
            <Grid2 key={index} size={3}>
              <Skeleton key={index} animation="wave" width={'24.125rem'} height={'3.375rem'} />
            </Grid2>
          ))}
        </Grid2>
      </Stack>
    </Paper>
  );
}

function WorkstationsSkeleton() {
  return (
    <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
      <Stack spacing={4}>
        <Skeleton animation="wave" width={'10.18rem'} height={'1.75rem'} />
        <Box>
          {[...Array(4)].map((_, index) => (
            <Skeleton key={index} animation="wave" width={'100%'} height={'4.375rem'} />
          ))}
        </Box>
      </Stack>
    </Paper>
  );
}

export function DataCollectionSkeleton() {
  return (
    <Container>
      <HeaderSkeleton />
      <FormSkeleton />
      <WorkstationsSkeleton />
    </Container>
  );
}

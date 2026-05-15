import { Box, Button, styled, Typography } from '@mui/material';
import { HubIconsModules } from '../HubIconsModules';
import { useRemoteRoute } from '@/hooks/useRemoteRoute';
import { useQueryClient } from '@tanstack/react-query';

const StyledTitle = styled(Typography)`
  color: #5d5d5d;
  text-transform: none;
  font-size: 11px;
  line-height: 16px;
`;

interface NavButtonProps {
  iconName: string;
  label: string;
  path: string;
}

export function NavButton({ iconName, label, path }: NavButtonProps) {
  const { navigate } = useRemoteRoute();
  const queryClient = useQueryClient();

  const handleNavigation = () => {
    queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-List'] });
    queryClient.invalidateQueries({ queryKey: ['Pendencys-List'] });
    navigate.navigate(path);
  };

  return (
    <Button onClick={handleNavigation} sx={{ minWidth: 'auto' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <HubIconsModules iconName={iconName} />
        <StyledTitle>{label}</StyledTitle>
      </Box>
    </Button>
  );
}

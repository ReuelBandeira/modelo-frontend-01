
import { Box, useTheme } from '@mui/material';


type SuggestionTagProps = {
  workstationDesription: string | JSX.Element;
  showTitle?: boolean;
  showSubtitle?: boolean
};

export const SchedulingTag = ({ workstationDesription }: SuggestionTagProps) => {

  const theme = useTheme();
  return (
        <Box
          data-testid="scheduling-tag"
          sx={{
            display: 'flex',
            justifyContent: 'center',  
            alignItems: 'center',       
            background: theme.fill?.background,
            padding: '1rem',
            borderRadius: '8px',
            border: `1px solid ${theme.palette.tags.borderScheduling}`,
            fontSize: '0.875rem',
            color: theme.palette.tags.textScheduling,
          }}
        >
          <span style={{ fontWeight: 700, color: "#0050dc", textAlign: "center" }}>
            {workstationDesription}
          </span>
        </Box>
  );
};

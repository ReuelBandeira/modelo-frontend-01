import { Box, Step, StepLabel, Stepper, useTheme } from '@mui/material';
import type { StepIconProps } from '@mui/material/StepIcon';
import { styled } from '@mui/material/styles';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import CheckIcon from '@mui/icons-material/Check';

interface StepNavigationProps {
  activeStep: number;
  steps: string[];
}

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 24,
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 1,
    border: 0,
    margin: '0 30px',
    backgroundColor: theme.palette.grey[300],
    borderRadius: 1,
  },
  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    backgroundColor: theme.palette.primary[100],
  },
  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    backgroundColor: theme.palette.success[100],
  },
}));

const ColorStepIcon = (props: StepIconProps) => {
  const theme = useTheme();
  const { active, completed, icon } = props;

  if (completed) {
    return (
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: theme.palette.success['400'],
          color: 'common.white',
        }}
      >
        <CheckIcon sx={{ fontSize: 18 }} />
      </Box>
    );
  }

  if (active) {
    return (
      <Box
        component="span"
        sx={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: theme.palette.inputs?.digitStroke,
          color: 'common.white',
        }}
      >
        <Box component="span" sx={{ fontSize: 13, fontWeight: 700 }}>
          {icon}
        </Box>
      </Box>
    );
  }

  return (
    <Box
      component="span"
      sx={{
        width: 32,
        height: 32,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '2px solid',
        borderColor: 'grey.300',
        color: 'text.disabled',
        bgcolor: 'grey.300',
      }}
    >
      <Box component="span" sx={{ fontSize: 13, fontWeight: 700 }}>
        {icon}
      </Box>
    </Box>
  );
};

export const StepNavigation = ({ activeStep, steps }: StepNavigationProps) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        width: '100%',
        backgroundColor: theme.palette.card.background,
        p: 3,
        borderRadius: 2,
      }}
    >
      <Stepper activeStep={activeStep} alternativeLabel connector={<ColorlibConnector />}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel
              slots={{ stepIcon: ColorStepIcon }}
              sx={{
                '& .MuiStepLabel-label.Mui-completed': {
                  color: 'success.main',
                },
                '& .MuiStepLabel-label.Mui-active': {
                  color: theme.palette.inputs?.digitStroke,
                },
                '& .MuiStepLabel-label': { color: 'text.disabled' },
                '& .MuiStepLabel-label.MuiStepLabel-label': {
                  fontSize: 13,
                },
              }}
            >
              {label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

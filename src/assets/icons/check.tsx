import { SvgIcon, useTheme } from '@mui/material';

export function CheckIcon() {
  const theme = useTheme();
  return (
    <SvgIcon>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="12" cy="12" r="9" stroke={theme.palette.table?.fontActive} stroke-width="2" />
        <path
          d="M7 11.4L11 15L17 9"
          stroke={theme.palette.table?.fontActive}
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      ;
    </SvgIcon>
  );
}

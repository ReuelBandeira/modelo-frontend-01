import { SvgIcon, useTheme } from '@mui/material';

export function AvNavIcon({ current = false }: { current?: boolean }) {
  const theme = useTheme();
  const strokeColor = current ? theme.palette.success[500] : theme.palette.common.white;

  return (
    <SvgIcon sx={{ fontSize: '24px' }} viewBox="0 0 40 40">
      <rect
        x="6"
        y="6"
        width="28"
        height="20"
        rx="3.5"
        ry="3.5"
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <rect
        x="12"
        y="30"
        width="16"
        height="3.5"
        rx="1.75"
        ry="1.75"
        fill={strokeColor}
      />

      <path
        d="M19 26.5 L21 26.5"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />

      <circle
        cx="20"
        cy="15"
        r="5"
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M15.2 18.4
           A5 5 0 0 0 23.6 11.0"
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M20 15 L23.54 11.46 A5 5 0 0 0 25 15 Z"
        fill={strokeColor}
      />
      <path
        d="M20 11.4 V15"
        stroke={current ? theme.palette.common.white : '#00000000'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.0}
      />
    </SvgIcon>
  );
}

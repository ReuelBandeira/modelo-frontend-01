import { SvgIcon } from '@mui/material';

interface PlusIconProps {
  size?: 'small' | 'medium';
  color?: '#fff' | '#b0b6c6'
}

export function PlusIcon({ size = 'small', color='#fff' }: PlusIconProps) {
  return (
    <SvgIcon sx={{ fontSize: size === 'small' ? '18px' : '22px'}}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="21"
        viewBox="0 0 20 21"
        fill="none"
      >
        <path
          d="M4 10.5H10M10 10.5H16M10 10.5V4.5M10 10.5V16.5"
          stroke={color === '#fff' ? color : '#b0b6c6'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SvgIcon>
  );
}

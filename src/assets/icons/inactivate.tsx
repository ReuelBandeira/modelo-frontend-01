import { SvgIcon } from '@mui/material';

export function InactivateIcon() {
  return (
    <SvgIcon sx={{ fontSize: '16px' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8Z"
          stroke="#3D3D3D"
          strokeWidth="1.5"
        />
        <path
          d="M3 3.5L13 12.5"
          stroke="#3D3D3D"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SvgIcon>
  );
}

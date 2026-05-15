import { styled, SvgIcon as SvgIconBase } from '@mui/material';

const SvgIcon = styled(SvgIconBase)(({ theme }) => ({
  '& path': {
    fill: theme.palette.topBar?.textIconsButtons,
  },
}));

export function UserIcon() {
  return (
    <SvgIcon sx={{ width: '25px', height: '24px', marginLeft: '10px' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="25"
        height="24"
        viewBox="0 0 25 24"
        fill="none"
      >
        <path
          d="M12.5 12C14.9862 12 17 9.98625 17 7.5C17 5.01375 14.9862 3 12.5 3C10.0138 3 8 5.01375 8 7.5C8 9.98625 10.0138 12 12.5 12ZM12.5 14.25C9.49625 14.25 3.5 15.7575 3.5 18.75V19.875C3.5 20.4937 4.00625 21 4.625 21H20.375C20.9937 21 21.5 20.4937 21.5 19.875V18.75C21.5 15.7575 15.5037 14.25 12.5 14.25Z"
          fill="none"
        />
      </svg>
    </SvgIcon>
  );
}

import { SvgIcon, useTheme } from '@mui/material';

export function NotificationIcon({ current = false }: { current: boolean }) {
  const theme = useTheme();
  return (
    <SvgIcon sx={{ fontSize: '24px' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="41"
        height="40"
        viewBox="0 0 41 40"
        fill="none"
      >
        <path
          d="M31.0706 26.2031L29.2001 24.6154V18.4615C29.2001 14.6831 26.8222 11.52 22.6752 10.6831V9.84615C22.6752 8.82462 21.7037 8 20.5002 8C19.2968 8 18.3253 8.82462 18.3253 9.84615V10.6831C14.1638 11.52 11.8004 14.6708 11.8004 18.4615V24.6154L9.92989 26.2031C9.0164 26.9785 9.65439 28.3077 10.9449 28.3077H30.0411C31.3461 28.3077 31.9841 26.9785 31.0706 26.2031ZM26.3002 25.8462H14.7003V18.4615C14.7003 15.4092 16.8898 12.9231 20.5002 12.9231C24.1107 12.9231 26.3002 15.4092 26.3002 18.4615V25.8462ZM20.5002 32C22.0952 32 23.4002 30.8923 23.4002 29.5385H17.6003C17.6003 30.8923 18.8908 32 20.5002 32Z"
          fill={
            current ? theme.palette.success[500] : theme.palette.common.white
          }
        />
      </svg>
    </SvgIcon>
  );
}

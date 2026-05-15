import { SvgIcon, useTheme } from '@mui/material';

export function TimerIcon() {
  const theme = useTheme();
  return (
    <SvgIcon sx={{ fontSize: '24px' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M5.82794 14.9496C6.97318 16.0949 8.48011 16.8076 10.0919 16.9663C11.7038 17.1249 13.3207 16.7198 14.6673 15.8198C16.0139 14.9199 17.0067 13.5808 17.4766 12.0309C17.9465 10.4809 17.8644 8.81597 17.2443 7.31977C16.6242 5.82357 15.5044 4.5887 14.0758 3.82561C12.6472 3.06251 10.9982 2.81841 9.40985 3.1349C7.82145 3.45139 6.39195 4.30888 5.36495 5.56125C4.33796 6.81362 3.77701 8.38337 3.77772 10.003V11.5554M3.77772 11.5554L2.22217 9.99988M3.77772 11.5554L5.33327 9.99988M9.99993 6.88877V10.7777H13.8888"
          stroke={theme.palette.common.white}
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </SvgIcon>
  );
}

import { SvgIcon, useTheme } from '@mui/material';

interface PdfIcon {
  disabled: boolean;
}

export function PdfIcon({ disabled }: PdfIcon) {
  const theme = useTheme();
  return (
    <SvgIcon sx={{ width: ' 1.25rem', height: ' 1.25rem' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M16.2222 2H3.77778C2.8 2 2 2.8 2 3.77778V16.2222C2 17.2 2.8 18 3.77778 18H16.2222C17.2 18 18 17.2 18 16.2222V3.77778C18 2.8 17.2 2 16.2222 2ZM7.77778 9.55556C7.77778 10.2667 7.15556 10.8889 6.44444 10.8889H5.55556V12.6667H4.22222V7.33333H6.44444C7.15556 7.33333 7.77778 7.95556 7.77778 8.66667V9.55556ZM12.2222 11.3333C12.2222 12.0444 11.6 12.6667 10.8889 12.6667H8.66667V7.33333H10.8889C11.6 7.33333 12.2222 7.95556 12.2222 8.66667V11.3333ZM15.7778 8.66667H14.4444V9.55556H15.7778V10.8889H14.4444V12.6667H13.1111V7.33333H15.7778V8.66667ZM10 8.66667H10.8889V11.3333H10V8.66667ZM5.55556 8.66667H6.44444V9.55556H5.55556V8.66667Z"
          fill={disabled ? theme.palette.grey[300] : theme.palette.common.white}
        />
      </svg>
    </SvgIcon>
  );
}

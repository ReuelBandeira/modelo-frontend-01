import { SvgIcon, useTheme } from '@mui/material';

export function TrashIcon() {
  const theme = useTheme();
  return (
    <SvgIcon
      sx={({}) => ({
        fontSize: '20px',
        '& path': {
          stroke: theme.palette.buttons.btSamples,
        },
      })}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M2.99744 6.85315H21.0025"
          stroke="#6B6B6B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.4303 6.85719L18.4303 19.108C18.4301 19.3566 18.3825 19.6027 18.2901 19.8324C18.1977 20.062 18.0623 20.2706 17.8917 20.4463C17.721 20.622 17.5185 20.7613 17.2956 20.8563C17.0728 20.9513 16.8339 21.0001 16.5927 21H7.40712C7.16594 21.0001 6.92711 20.9513 6.70424 20.8563C6.48137 20.7613 6.27884 20.622 6.10821 20.4463C5.93758 20.2706 5.80219 20.062 5.70977 19.8324C5.61735 19.6027 5.56972 19.3566 5.56958 19.108L5.56964 6.85719M8.32491 6.85719V4.89201C8.32505 4.64341 8.37269 4.39727 8.4651 4.16765C8.55752 3.93802 8.69291 3.72941 8.86354 3.55372C9.03417 3.37803 9.23671 3.2387 9.45957 3.14369C9.68244 3.04869 9.92128 2.99986 10.1625 3H13.8365C14.0777 2.99986 14.3165 3.04869 14.5394 3.14369C14.7622 3.2387 14.9648 3.37803 15.1354 3.55372C15.306 3.72941 15.4414 3.93802 15.5338 4.16765C15.6263 4.39727 15.6739 4.64341 15.674 4.89201V6.85719"
          stroke="#6B6B6B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.42786 10.7114V17.1418"
          stroke="#6B6B6B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5721 10.7114V17.1418"
          stroke="#6B6B6B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SvgIcon>
  );
}

import { SvgIcon, useTheme } from '@mui/material';

export function TimesAndMovementsIcon() {
  const theme = useTheme();
  return (
    <SvgIcon sx={{ fontSize: '2rem', marginRight: '.62rem' }}>
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_4362_918)">
          <path
            opacity="0.4"
            d="M15.9264 26.7401C21.179 26.7401 25.4371 22.482 25.4371 17.2294C25.4371 11.9768 21.179 7.71875 15.9264 7.71875C10.6738 7.71875 6.41577 11.9768 6.41577 17.2294C6.41577 22.482 10.6738 26.7401 15.9264 26.7401Z"
            fill={
              theme.palette.mode === 'dark' ? theme.palette.grey[400] : theme.palette.primary[500]
            }
          />
          <path
            d="M15.9265 17.6908C15.4767 17.6908 15.1038 17.3178 15.1038 16.8681V11.3833C15.1038 10.9335 15.4767 10.5605 15.9265 10.5605C16.3762 10.5605 16.7492 10.9335 16.7492 11.3833V16.8681C16.7492 17.3178 16.3762 17.6908 15.9265 17.6908Z"
            stroke={theme.palette.topBar?.title}
          />
          <path
            d="M12.6077 5.5957H19.2446"
            stroke={theme.palette.topBar?.title}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M31.4823 16C31.4823 24.542 24.5576 31.4667 16.0156 31.4667C7.47362 31.4667 0.548958 24.542 0.548958 16C0.548958 7.458 7.47362 0.533333 16.0156 0.533333C24.5576 0.533333 31.4823 7.458 31.4823 16Z"
            stroke={theme.palette.topBar?.title}
            strokeWidth="1.06667"
          />
        </g>
        <defs>
          <clipPath id="clip0_4362_918">
            <rect width="32" height="32" fill="white" />
          </clipPath>
        </defs>
      </svg>
      ;
    </SvgIcon>
  );
}

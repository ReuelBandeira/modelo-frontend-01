import { SvgIcon, useTheme } from '@mui/material';

export function ReportsIcon({ current = false }: { current: boolean }) {
  const theme = useTheme();
  return (
    <SvgIcon sx={{ fontSize: '24px' }}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M24.1538 6H10C8.89543 6 8 6.89543 8 8V33C8 34.1046 8.89543 35 10 35H30C31.1046 35 32 34.1046 32 33V13M24.1538 6L32 13M24.1538 6V11C24.1538 12.1046 25.0493 13 26.1538 13H32"
          stroke={current ? theme.palette.success[500] : theme.palette.common.white}
          stroke-width="2"
        />
        <mask
          id="path-2-inside-1_6744_13805"
          fill={current ? theme.palette.success[500] : theme.palette.common.white}
        >
          <rect x="11.4286" y="25.0312" width="4.28571" height="6.34375" rx="0.6" />
        </mask>
        <rect
          x="11.4286"
          y="25.0312"
          width="4.28571"
          height="6.34375"
          rx="0.6"
          stroke={current ? theme.palette.success[500] : theme.palette.common.white}
          stroke-width="2.8"
          mask="url(#path-2-inside-1_6744_13805)"
        />
        <mask id="path-3-inside-2_6744_13805" fill={current ? theme.palette.success[500] : theme.palette.common.white}>
          <rect x="17.4286" y="21.4062" width="4.28571" height="9.96875" rx="0.6" />
        </mask>
        <rect
          x="17.4286"
          y="21.4062"
          width="4.28571"
          height="9.96875"
          rx="0.6"
          stroke={current ? theme.palette.success[500] : theme.palette.common.white}
          stroke-width="2.8"
          mask="url(#path-3-inside-2_6744_13805)"
        />
        <mask id="path-4-inside-3_6744_13805" fill={current ? theme.palette.success[500] : theme.palette.common.white}>
          <rect x="23.4286" y="18.6875" width="4.28571" height="12.6875" rx="0.6" />
        </mask>
        <rect
          x="23.4286"
          y="18.6875"
          width="4.28571"
          height="12.6875"
          rx="0.6"
          stroke={current ? theme.palette.success[500] : theme.palette.common.white}
          stroke-width="2.8"
          mask="url(#path-4-inside-3_6744_13805)"
        />
      </svg>

      {/* <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 7.75C6 7.28587 6.18437 6.84075 6.51256 6.51256C6.84075 6.18437 7.28587 6 7.75 6H15.75C16.2141 6 16.6592 6.18437 16.9874 6.51256C17.3156 6.84075 17.5 7.28587 17.5 7.75V18.5C17.5 18.9641 17.3156 19.4092 16.9874 19.7374C16.6592 20.0656 16.2141 20.25 15.75 20.25H7.75C7.28587 20.25 6.84075 20.0656 6.51256 19.7374C6.18437 19.4092 6 18.9641 6 18.5V7.75ZM22.5 7.75C22.5 7.28587 22.6844 6.84075 23.0126 6.51256C23.3408 6.18437 23.7859 6 24.25 6H32.25C32.7141 6 33.1592 6.18437 33.4874 6.51256C33.8156 6.84075 34 7.28587 34 7.75V11.25C34 11.7141 33.8156 12.1592 33.4874 12.4874C33.1592 12.8156 32.7141 13 32.25 13H24.25C23.7859 13 23.3408 12.8156 23.0126 12.4874C22.6844 12.1592 22.5 11.7141 22.5 11.25V7.75ZM6 27C6 26.5359 6.18437 26.0908 6.51256 25.7626C6.84075 25.4344 7.28587 25.25 7.75 25.25H15.75C16.2141 25.25 16.6592 25.4344 16.9874 25.7626C17.3156 26.0908 17.5 26.5359 17.5 27V32.25C17.5 32.7141 17.3156 33.1592 16.9874 33.4874C16.6592 33.8156 16.2141 34 15.75 34H7.75C7.28587 34 6.84075 33.8156 6.51256 33.4874C6.18437 33.1592 6 32.7141 6 32.25V27ZM22.5 19.75C22.5 19.2859 22.6844 18.8408 23.0126 18.5126C23.3408 18.1844 23.7859 18 24.25 18H32.25C32.7141 18 33.1592 18.1844 33.4874 18.5126C33.8156 18.8408 34 19.2859 34 19.75V32.25C34 32.7141 33.8156 33.1592 33.4874 33.4874C33.1592 33.8156 32.7141 34 32.25 34H24.25C23.7859 34 23.3408 33.8156 23.0126 33.4874C22.6844 33.1592 22.5 32.7141 22.5 32.25V19.75Z"
          stroke={current ? theme.palette.success[500] : theme.palette.common.white}
          stroke-width="2"
        />
      </svg> */}
    </SvgIcon>
  );
}

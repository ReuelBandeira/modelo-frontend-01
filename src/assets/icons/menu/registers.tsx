import { SvgIcon, useTheme } from '@mui/material';

export function RegistersIcon({ current = false }: { current: boolean }) {
  const theme = useTheme();
  return (
    <SvgIcon sx={{ fontSize: '24px' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
      >
        <path
          d="M26.6667 10.6667L23.448 7.44808C22.948 6.94795 22.2699 6.6669 21.5627 6.66675H10.6667C9.95942 6.66675 9.28115 6.9477 8.78105 7.4478C8.28095 7.94789 8 8.62617 8 9.33341V30.6667C8 31.374 8.28095 32.0523 8.78105 32.5524C9.28115 33.0525 9.95942 33.3334 10.6667 33.3334H26.6667C27.3739 33.3334 28.0522 33.0525 28.5523 32.5524C29.0524 32.0523 29.3333 31.374 29.3333 30.6667"
          stroke={current ? theme.palette.success[500] : theme.palette.common.white}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31.1706 20.8346C31.7017 20.3035 32.0001 19.5831 32.0001 18.832C32.0001 18.0808 31.7017 17.3604 31.1706 16.8293C30.6394 16.2981 29.919 15.9998 29.1679 15.9998C28.4167 15.9998 27.6964 16.2981 27.1652 16.8293L21.8186 22.1786C21.5016 22.4954 21.2695 22.8871 21.1439 23.3173L20.0279 27.144C19.9944 27.2587 19.9924 27.3803 20.0221 27.4961C20.0517 27.6118 20.112 27.7175 20.1965 27.802C20.281 27.8865 20.3867 27.9468 20.5024 27.9764C20.6182 28.0061 20.7398 28.0041 20.8546 27.9706L24.6812 26.8546C25.1114 26.729 25.5031 26.497 25.8199 26.18L31.1706 20.8346Z"
          stroke={current ? theme.palette.success[500] : theme.palette.common.white}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SvgIcon>
  );
}

import { styled, SvgIcon as SvgIconBase } from '@mui/material';

type Status = 'notification' | 'button-active' | 'button-default';

interface BellIconProps {
  type: Status;
}

const SvgIcon = styled(SvgIconBase)<{ $type: Status }>(({ theme, $type }) => ({
  '& path': {
    fill:
      $type === 'button-default'
        // ? theme.colors['top bar']['text-&-icons-buttons']
        ? theme.palette.topBar?.textIconsButtons
        : $type === 'button-active'
          // ? theme.base.colors['black-and-white'].white
          ? theme.palette.common.white
          // : theme.colors.screen.initial['title 2 - mid'],
          : theme.palette.initial?.title02Mid,
  },
}));

export function BellIcon({ type }: BellIconProps) {
  return (
    <SvgIcon $type={type} sx={{ width: '24px', height: '24px' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M19.5676 16.6523L18.2285 15.4615V10.8462C18.2285 8.01231 16.5261 5.64 13.5573 5.01231V4.38462C13.5573 3.61846 12.8618 3 12.0002 3C11.1386 3 10.4431 3.61846 10.4431 4.38462V5.01231C7.46388 5.64 5.77185 8.00308 5.77185 10.8462V15.4615L4.43276 16.6523C3.77879 17.2338 4.23553 18.2308 5.1594 18.2308H18.8306C19.7648 18.2308 20.2216 17.2338 19.5676 16.6523ZM16.1524 16.3846H7.84796V10.8462C7.84796 8.55692 9.41542 6.69231 12.0002 6.69231C14.5849 6.69231 16.1524 8.55692 16.1524 10.8462V16.3846ZM12.0002 21C13.142 21 14.0763 20.1692 14.0763 19.1538H9.92407C9.92407 20.1692 10.8479 21 12.0002 21Z"
          fill="none"
        />
      </svg>
    </SvgIcon>
  );
}

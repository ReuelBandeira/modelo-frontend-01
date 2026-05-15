import { SvgIcon } from '@mui/material';
import { useTheme } from '@mui/material/styles';

interface EditIconProps {
  bgColor?: string;
}

export function EditIcon({ bgColor }: EditIconProps) {
  const theme = useTheme();
  return (
    <SvgIcon sx={{ fontSize: '16px', color: theme.palette.table?.fontActive }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M8 13.8334H13.8333"
          stroke={bgColor ? bgColor : 'currentColor'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.0582 1.4844C12.3863 1.16936 12.8248 0.995482 13.2796 1.00009C13.7344 1.0047 14.1693 1.18742 14.491 1.50905C14.8126 1.83067 14.9953 2.26556 14.9999 2.72038C15.0045 3.17521 14.8306 3.61371 14.5156 3.94178L4.2762 14.1831L1 15L1.81881 11.7238L12.0582 1.4844Z"
          stroke={bgColor ? bgColor : 'currentColor'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SvgIcon>
  );
}

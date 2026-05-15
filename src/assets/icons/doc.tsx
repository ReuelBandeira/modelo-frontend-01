import { SvgIcon, useTheme } from "@mui/material";

interface DocIconProps {
  bgColor?: string;
}

export function DocIcon({ bgColor }: DocIconProps) {
  const theme = useTheme();
  return (
    <SvgIcon sx={{ fontSize: '24px' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M3 5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5Z"
          stroke={bgColor ? bgColor : theme.palette.table?.fontActive}
          stroke-width="2"
        />
        <path
          d="M7 7H17M7 12H17M7 17H12"
          stroke={bgColor ? bgColor : theme.palette.table?.fontActive}
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </SvgIcon>
  );
}

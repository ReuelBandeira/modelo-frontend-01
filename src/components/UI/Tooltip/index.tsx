// import { ReactNode } from 'react';
// import { styled, Tooltip as TooltipBase, tooltipClasses, TooltipProps, Zoom } from '@mui/material';

// type Props = {
//   formIsValid: boolean;
//   children: ReactNode;
//   direction: TooltipProps['placement'];
//   text: string;
// };

// const Tooltip = styled(({ className, ...props }: TooltipProps) => (
//   <TooltipBase {...props} classes={{ popper: className }} />
// ))(() => ({
//   [`& .${tooltipClasses.tooltip}`]: {
//     backgroundColor: '#ffffff',
//     color: '#3D3D3D',
//     fontSize: '1rem',
//     borderRadius: '0.5rem',
//     textAlign: 'center',
//   },
//   [`& .${tooltipClasses.arrow}`]: {
//     color: '#ffffff',
//   },
// }));

// export function CronoTooltip({ children, direction, text, formIsValid }: Props) {
//   return (
//     <Tooltip
//       title={text}
//       placement={direction}
//       arrow
//       slots={{
//         transition: Zoom,
//       }}
//       disableHoverListener={formIsValid}
//     >
//       <span>{children}</span>
//     </Tooltip>
//   );
// }

// theme.palette.buttonConfig.btnConfigOpen;

import { ReactNode, useState, isValidElement, cloneElement } from 'react';
import {
  styled,
  Tooltip as TooltipBase,
  tooltipClasses,
  TooltipProps,
  Zoom,
  ClickAwayListener,
  useTheme,
} from '@mui/material'

type Props = {
  formIsValid: boolean;
  children: ReactNode;
  direction: TooltipProps['placement'];
  text: string;
};

const Tooltip = styled(({ className, ...props }: TooltipProps) => (
  <TooltipBase {...props} classes={{ popper: className }} />
))(() => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: '#ffffff',
    color: '#3D3D3D',
    fontSize: '1rem',
    borderRadius: '0.5rem',
    textAlign: 'center',
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: '#ffffff',
  },
}));

export function CronoTooltip({ children, direction, text, formIsValid }: Props) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();

  const handleToggle = () => {
    if (!formIsValid) setOpen((prev) => !prev);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const styledChild =
    isValidElement(children) && !formIsValid
      ? cloneElement(children, {
          ...(children.props || {}),
          style: {
            ...(children.props?.style || {}),
            backgroundColor: open ? theme.palette.buttonConfig.btnConfigOpen : 'transparent',
            transition: 'background-color 0.2s ease-in-out',
            color: open ? theme.palette.common.white : theme.palette.buttonConfig.btnConfigDefaultIcon,
          },
        })
      : children;

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <div style={{ display: 'inline-block' }} onClick={handleToggle}>
        <Tooltip
          title={text}
          placement={direction}
          arrow
          slots={{ transition: Zoom }}
          disableFocusListener
          disableHoverListener
          disableTouchListener
          open={open}
        >
          <span>{styledChild}</span>
        </Tooltip>
      </div>
    </ClickAwayListener>
  );
}
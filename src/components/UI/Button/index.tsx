import { Button as ButtonBase, ButtonProps as ButtonBaseProps, css, styled } from '@mui/material';
import { ForwardedRef, forwardRef, ReactNode } from 'react';

interface ButtonProps extends ButtonBaseProps {
  buttonType?: 'simple' | 'square' | 'circle';
  isActive?: boolean;
  children?: ReactNode;
  variantColor?: 'error' | 'success';
}

type ButtonStyleProps = {
  $variantcolor?: 'error' | 'success';
};


const variantError = css`
  background-color: #e51e2a;
  color: #ffffff;
  border-radius: 24px;
  &:hover {
    background-color: #c21d27;
  }
  &:focus {
    background-color: #e51e2a;
    outline: #ff6a73;
    outline-offset: 1px;
  }
`;

const variantSuccess = css`
  background-color: #14c850;
  color: #ffffff;
  border-radius: 24px;
  &:hover {
    background-color: #0f5829;
  }
  &:focus {
    background-color: #14c850;
    outline: #d9f9b3;
    outline-offset: 1px;
  }
`;

const SimpleButton = styled(ButtonBase)<ButtonStyleProps>(({ $variantcolor }) => ({
  paddingInline: '1.5rem',
  height: '2.5rem',
  borderRadius: '24px',
  ...($variantcolor === 'error' && variantError),
  ...($variantcolor === 'success' && variantSuccess),
}));

const SquareButton = styled(ButtonBase)<{ $active?: boolean }>(({ $active, theme }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const styles: any = {
    padding: '.625rem',
    minHeight: '2.75rem',
    maxHeight: '2.75rem',
    minWidth: '2.75rem',
    maxWidth: '2.75rem',
    borderRadius: '8px',
  };

  if ($active) styles.backgroundColor = theme.palette.primary[500];

  return styles;
});

const CircleButton = styled(ButtonBase)(({ theme }) => ({
  padding: '.625rem',
  minHeight: '2.75rem',
  maxHeight: '2.75rem',
  minWidth: '2.75rem',
  maxWidth: '2.75rem',
  borderRadius: '50%',

  backgroundColor: theme.palette.primary[700],
  color: theme.palette.common.white,
  '&:hover': {
    backgroundColor: theme.palette.primary[900],
  },
  '&:focus': {
    backgroundColor: theme.palette.primary[700],
    outline: `1px solid ${theme.palette.primary[500]}`,
    outlineOffset: '1px',
  },
  '&.Mui-selected': {
    backgroundColor: theme.palette.primary[800],
    outline: `1px solid ${theme.palette.primary[300]}`,
    outlineOffset: '1px',
  },
}));

const Button = forwardRef(function Button(
  { buttonType = 'simple', isActive, children, variantColor, ...props }: ButtonProps,
  ref: ForwardedRef<HTMLButtonElement>
) {
  if (buttonType === 'simple')
    return (
      <SimpleButton $variantcolor={variantColor} ref={ref} {...props}>
        {children}
      </SimpleButton>
    );

  if (buttonType === 'square')
    return (
      <SquareButton ref={ref} $active={isActive} {...props}>
        {children}
      </SquareButton>
    );

  if (buttonType === 'circle')
    return (
      <CircleButton ref={ref} {...props}>
        {children}
      </CircleButton>
    );

  return (
    <SimpleButton ref={ref} {...props}>
      {children}
    </SimpleButton>
  );
});

export { Button };

// import { Button as ButtonBase, ButtonProps as ButtonBaseProps, css, styled } from '@mui/material';
// import { forwardRef } from 'react';

// interface ButtonProps extends ButtonBaseProps {
//   buttonType?: 'simple' | 'square' | 'circle';
//   variantColor?: 'error';
// }

// type ButtonStyleProps = {
//   $variantcolor?: 'error';
// };

// const variantError = css`
//   background-color: #e51e2a;
//   color: #ffffff;
//   &:hover {
//     background-color: #c21d27;
//   }
//   &:focus {
//     background-color: #e51e2a;
//     outline: #ff6a73;
//     outline-offset: 1px;
//   }
// `;

// const SimpleButton = styled(ButtonBase)<ButtonStyleProps>`
//   padding-inline: 1.5rem;
//   height: 2.5rem;
//   border-radius: 24px;
//   ${({ $variantcolor }) => $variantcolor === 'error' && variantError};

//   &.Mui-disabled {
//     pointer-events: auto !important;
//   }
// `;

// const SquareButton = styled(ButtonBase)({
//   padding: '.625rem',
//   minHeight: '2.75rem',
//   maxHeight: '2.75rem',
//   minWidth: '2.75rem',
//   maxWidth: '2.75rem',
//   borderRadius: '8px',
// });

// const CircleButton = styled(ButtonBase)({
//   padding: '.625rem',
//   minHeight: '2.75rem',
//   maxHeight: '2.75rem',
//   minWidth: '2.75rem',
//   maxWidth: '2.75rem',
//   borderRadius: '50%',

//   backgroundColor: '#0A2A61',
//   color: '#FFFFFF',
//   '&:hover': {
//     backgroundColor: '#0E1D38',
//   },
//   '&:focus': {
//     backgroundColor: '#0A2A61',
//     outline: '1px solid #0050DC',
//     outlineOffset: '1px',
//   },
//   '&.Mui-selected': {
//     backgroundColor: '#0C244D',
//     outline: '1px solid #4691FF',
//     outlineOffset: '1px',
//   },
// });

// const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
//   { buttonType = 'simple', children, variantColor, ...props },
//   ref
// ) {
//   if (buttonType === 'simple')
//     return (
//       <SimpleButton $variantcolor={variantColor} {...props} ref={ref}>
//         {children}
//       </SimpleButton>
//     );
//   if (buttonType === 'square')
//     return (
//       <SquareButton {...props} ref={ref}>
//         {children}
//       </SquareButton>
//     );
//   if (buttonType === 'circle')
//     return (
//       <CircleButton {...props} ref={ref}>
//         {children}
//       </CircleButton>
//     );

//   return (
//     <SimpleButton $variantcolor={variantColor} {...props} ref={ref}>
//       {children}
//     </SimpleButton>
//   );
// });

// export { Button };

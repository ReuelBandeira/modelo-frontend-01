import { Box, styled } from '@mui/material';

type CardResumeProps = {
  $size?: 'small' | 'medium' | 'large';
  $bgColor?: string;
  $fontColor?: string;
};

export const BoxStyled = styled(Box)<CardResumeProps>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  height: 8.0625rem;
  width: ${({ $size }) => ($size === 'small' ? '19rem' : 'auto')};
  max-width: ${({ $size }) => ($size === 'small' ? '19rem' : 'auto')};
  /* height: 5.625rem; */
  /* max-height: 5.625rem; */
  padding: ${({ $fontColor }) => (!!$fontColor ? '1rem' : '1.5rem')};
  background: ${({ $bgColor, theme }) =>
    $bgColor || theme.palette.primary[500]};
  border-radius: 0.5rem;
`;

export const Title = styled('span')<CardResumeProps>`
  /* font-size: ${({ $fontColor }) => ($fontColor ? '1.5rem' : '1.125rem')}; */
  font-size: 1rem;
  font-weight: ${({ $fontColor }) => ($fontColor ? 700 : 400)};
  color: ${({ $fontColor, theme }) => $fontColor || theme.palette.common.white};
`;

export const Value = styled('span')<CardResumeProps>`
  font-size: 1.625rem;
  font-weight: 700;
  color: ${({ $fontColor, theme }) => $fontColor || theme.palette.common.white};
`;

export const Footer = styled('span')<CardResumeProps>`
  font-size: 0.875rem;
    font-weight: 500;
    color: ${({ $fontColor, theme }) => $fontColor || theme.palette.common.white};
    font-size: large.75rem;
`;
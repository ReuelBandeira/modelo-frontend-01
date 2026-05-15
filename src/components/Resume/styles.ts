import { Box } from '@mui/material';
import styled from 'styled-components';

type ResumeProps = {
  $isHorizontal: boolean;
  $large: boolean;
  $secondText?: boolean;
  $textColor?: string;
};

export const ContainerResume = styled(Box)<ResumeProps>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;

  border-radius: 6px;
  width: 100%;
  max-width: ${({ $isHorizontal }) => ($isHorizontal ? '100%' : '22.875rem')};
  /* height: ${({ $large }) => ($large ? '10.5rem' : '10.5rem')}; */
  height: '10.5rem';
  color: #ffffff;
  padding: ${({ $secondText }) => $secondText ? '1.56rem' : '1.625px'};
`;

export const HeaderResume = styled.div<ResumeProps>`
  text-align: center;
`;

export const BodyResume = styled.div<ResumeProps>`
  text-align: center;
`;

export const FooterResume = styled.div<ResumeProps>`
  text-align: center;
  font-size: 0.875rem;
  color: ${({ $textColor }) => $textColor && $textColor};
`;

export const Title = styled.h2<ResumeProps>`
  font-weight: 700;
  font-size: ${({ $large }) => ($large ? '1.2rem' : '1.25rem')};
  text-align: center;
  color: ${({ $textColor }) => $textColor && $textColor};
`;

export const ValueText = styled.h3<ResumeProps>`
  font-weight: 700;
  /* font-size: ${({ $large }) => ($large ? '3rem' : '2rem')}; */
  font-size: 2rem;
  color: ${({ $textColor }) => $textColor && $textColor};
`;

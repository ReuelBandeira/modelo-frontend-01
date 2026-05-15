import { Grid2 } from '@mui/material';
import styled from 'styled-components';

export const TitleSample = styled.h2`
  font:
    700 1.5rem/1.9rem 'Inter',
    serif;
  color: #ffffff;
  margin: 0px;
`;

export const GridContentSample = styled(Grid2)`
  margin-bottom: 1rem;
  font-family: Inter;
  display: flex;
  align-items: center;
  position: relative;
`;

type IdSampleProps = {
  $isDisposal: boolean;
  $isOutlier: boolean;
  $isFilled: boolean;
};

export const TitleIdSample = styled.span<IdSampleProps>`
  background: ${({ $isDisposal, $isOutlier, $isFilled }) =>
    $isFilled
      ? '#5D5D5D'
      : $isOutlier
        ? '#FF8200'
        : $isDisposal
          ? '#E51E2A'
          : '#14C850'};
  min-height: 53.13px;
  width: 48px;
  border-radius: 6px 0px 0px 6px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

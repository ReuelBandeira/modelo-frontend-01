import styled from 'styled-components';

interface TitleProps {
  $color: string;
}

export const Container = styled.div`
  height: calc(100% - 5rem);
  padding-right: 1.5rem !important;
`;

export const ContentValue = styled.div<TitleProps>`
  display: flex;
  justify-content: end;
  font-weight: 700;
  font-size: 40px;
  color: ${({ $color }) => $color};
`;

export const ContentViewAll = styled.div`
  display: flex;
  justify-content: end;
  font-weight: 400;
  font-size: 12px;
  color: ${({ theme }) => theme.palette.graphs.font};
  cursor: pointer;
`;

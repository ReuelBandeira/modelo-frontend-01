import styled from 'styled-components';

export const Container = styled.div`
  min-height: calc(100% - 5rem);
  /* padding-bottom: 6.5rem; */
  padding-right: 4.5rem;
`;

export const Typography = styled.h3`
  text-align: start;
  color: ${({ theme }) => theme.palette.card?.font};
  margin-bottom: 1rem;
`;

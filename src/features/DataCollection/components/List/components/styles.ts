import styled from 'styled-components';

export const Container = styled.div`
  /* height: calc(100% - 5rem); */
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-right: 4.5rem;
  /* padding-bottom: 6.5rem; */
  /* padding-bottom: 7.5rem; */
`;

export const Title = styled.h2`
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem !important;
  font-weight: 700;

  color: ${({ theme }) => theme.palette.card?.font};

  ${({ theme }) => theme.breakpoints.up('lg')} {
    font-size: 1rem !important;
  }

  ${({ theme }) => theme.breakpoints.up('xl')} {
    font-size: 1.25rem !important;
  }
  margin: 0px;
`;

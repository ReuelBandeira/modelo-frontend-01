import styled from 'styled-components';

type TextProps = {
  $weight: 400 | 500;
  $marginRight?: '.5rem' | '1rem' | '0';
};

export const Container = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;

  margin-top: 1rem;
`;

export const Text = styled.span<TextProps>`
  font-family: 'Inter', sans-serif;
  line-height: 1.3;

  font-size: 0.875rem;
  font-weight: ${({ $weight }) => $weight};
  color: #5d5d5d;

  margin-left: 0.25rem;
  margin-right: ${({ $marginRight = '1rem' }) => $marginRight};
`;

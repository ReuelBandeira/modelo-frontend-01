import styled from 'styled-components';

type TextProps = {
  $weight: 400 | 500;
  $marginRight?: '.5rem' | '1rem' | '0';
};

type ContainerProps = {
  $noMargin?: boolean,
}

export const Container = styled.div<ContainerProps>`
  display: flex;
  justify-content: flex-start;
  align-items: center;

  margin-top: ${({ $noMargin }) => ($noMargin ? '0rem' : '1rem')};
`;

export const Text = styled.span<TextProps>`
  font-family: 'Inter', sans-serif;
  line-height: 1.3;

  font-size: 0.875rem;
  font-weight: ${({ $weight }) => $weight};
  color: ${({ theme }) => theme.palette.modal?.font};

  margin-left: 0.25rem;
  margin-right: ${({ $marginRight = '1rem' }) => $marginRight};
`;

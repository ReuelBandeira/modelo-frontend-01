import styled, { css } from 'styled-components';

type CardTitleProps = {
  $hasDescription: boolean;
  $twoTitles?: boolean;
  $isOpen?: boolean;
};

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
`;

export const CardTitle = styled.h2<CardTitleProps>`
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem !important;
  font-weight: 700;
  width: 100%;

  color: ${({ theme }) => theme.palette.card?.font};

  margin-bottom: ${({ $hasDescription, $isOpen }) =>
    $isOpen ? ($hasDescription ? '.5rem' : '2rem') : '0rem'};

  ${({ $twoTitles }) =>
    $twoTitles
      ? css`
          display: flex;
          justify-content: space-between;
        `
      : ''}

  ${({ theme }) => theme.breakpoints.up('lg')} {
    font-size: 1rem !important;
  }

  ${({ theme }) => theme.breakpoints.up('xl')} {
    font-size: 1.25rem !important;
  }
`;

type IconWrapperProps = {
  $isOpen: boolean;
  $hasDescription?: boolean;
};

export const IconWrapper = styled.div<IconWrapperProps>`
  margin-left: 0.5rem;
  display: flex;
  /* margin-bottom: 2rem; */
  margin-bottom: ${({ $hasDescription, $isOpen }) =>
    $isOpen ? ($hasDescription ? '.5rem' : '2rem') : '0rem'};
  transition: transform 0.25s ease;
  ${({ $isOpen }) =>
    $isOpen &&
    css`
      transform: rotate(180deg);
    `}
`;

export const CardDescription = styled.span`
  display: block;
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 400;

  color: ${({ theme }) => theme.palette.card?.font};

  margin-bottom: 2rem;
`;

type CardWrapperProps = {
  type?: 'light' | 'gray';
  $noMarginTop?: boolean;
};

export const CardWrapper = styled.div<CardWrapperProps>`
  position: relative;
  width: 100%;
  padding: 1rem 1.5rem;
  border-radius: 8px;

  background-color: ${({ type, theme }) =>
    type === 'gray'
      ? theme.palette.initial?.bgScreem
      : theme.palette.card.background};

  & + & {
    margin-top: ${({ $noMarginTop }) => ($noMarginTop ? '0rem' : '1rem')};
  }

  & ::before {
    display: none;
  }
`;

type ContentWrapperProps = {
  $isOpen: boolean;
  $height: number;
};

export const ContentWrapper = styled.div<ContentWrapperProps>`
  /* overflow: hidden; */
  transition:
    max-height 0.25s ease,
    opacity 0.25s ease;
  max-height: ${({ $isOpen, $height }) => ($isOpen ? `${$height}px` : '0px')};
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
`;

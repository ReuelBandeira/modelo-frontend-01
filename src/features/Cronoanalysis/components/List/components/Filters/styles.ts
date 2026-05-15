import { Button as ButtonBase } from '@/components/UI';
import styled from 'styled-components';

export const Content = styled.section`
  display: flex;
  flex-direction: column;
`;

export const Form = styled.form`
  display: grid;
  flex-flow: column;
  grid-template-columns: minmax(8.75rem, 16.25rem) 1fr 2.75rem;

  gap: 1.25rem;
  margin-top: 1rem;
`;

export const Button = styled(ButtonBase)`
  margin-block: auto !important;
`;

type FooterProps = {
  $isVisible: boolean;
};

export const Footer = styled.footer<FooterProps>`
  display: flex;
  flex-direction: row;

  margin-top: ${({ $isVisible }) => ($isVisible ? '1rem' : '')};
  gap: 1rem;
`;

export const FilterContent = styled.div`
  display: flex;
  padding: 0.5rem 1rem;
  align-items: center;
  gap: 0.5rem;

  border-radius: 16px;
  border: 1px solid #d1d1d1;
  background: #e7e7e7;

  color: #454545;
  font-family: 'Inter', serif;
  font-size: 0.75rem;
  font-style: normal;
  font-weight: 400;
  line-height: 130%;

  svg {
    font-size: 1rem;
    cursor: pointer;
  }
`;

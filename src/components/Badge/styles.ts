import styled from 'styled-components';

type Props = {
  color: string;
  textColor?: string;
};

// fontFamily: '"Inter", serif',
export const BadgeContainer = styled.div<Props>`
  font-family: 'inter';
  /* max-width: 181px; */
  margin-inline: auto;
  border-radius: 20px;
  text-align: center;
  padding-inline: 1rem;
  padding-block: 0.25rem;
  font-weight: 700;
  margin: 0;
  border-radius: 8px !important;

  background-color: ${({ color }) => color};
  color: ${({ textColor }) => textColor || '#FFF'};
`;
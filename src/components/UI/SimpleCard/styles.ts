import styled from 'styled-components';

type SmplCardProps = {
  $bgColor: string;
};

type SmplCardTextProps = {
  $color: string;
};

export const SmplCard = styled.div<SmplCardProps>`
  background: ${({ $bgColor }) => $bgColor};
  max-width: 282px;
  width: 282px;
  height: 15rem;
  padding: 3.71rem 2.84rem;
  border-radius: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  align-self: center;
`;

export const SmplCardTitle = styled.div<SmplCardTextProps>`
  font-weight: 500;
  font-size: 1.2rem;
  text-align: center;
  font-family: 'Inter', sans-serif;
  color: ${({ $color }) => $color};
  `;

export const SmplCardValue = styled.div<SmplCardTextProps>`
  font-size: 3.5rem;
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  color: ${({ $color }) => $color};
`;

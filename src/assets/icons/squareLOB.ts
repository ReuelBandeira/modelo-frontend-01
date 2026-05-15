import styled from 'styled-components';

type SquareProps = {
  $type: 'yellow' | 'gray';
};

export const SquareLOB = styled.div<SquareProps>`
  border-radius: 4px;
  background-color: ${({ $type }) =>
    $type === 'yellow' ? '#fdb014' : '#4F4F4F'};

  width: 1rem;
  height: 1rem;
`;

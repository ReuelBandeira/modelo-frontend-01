import arrowDownLOB from '@assets/icons/arrowDownLOB.svg';
import arrowUpLOB from '@assets/icons/arrowUpLOB.svg';

import { SquareLOB } from '@/assets/icons/squareLOB';
import { Container, Text } from './styles';

export function Caption() {
  return (
    <Container>
      <Text $weight={400} $marginRight=".5rem">
        Legenda:
      </Text>

      <img src={arrowUpLOB} />
      <Text $weight={500}>Acima de 85%</Text>

      <SquareLOB $type="yellow" />
      <Text $weight={500}>Abaixo de 85%</Text>

      <img src={arrowDownLOB} />
      <Text $weight={500}>Abaixo de 75%</Text>

      <SquareLOB $type="gray" />
      <Text $weight={500} $marginRight="0">
        N/A
      </Text>
    </Container>
  );
}

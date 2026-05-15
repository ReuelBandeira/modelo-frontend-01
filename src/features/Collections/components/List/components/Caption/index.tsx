import arrowDownLOB from '@assets/icons/arrowDownLOB.svg';
import arrowUpLOB from '@assets/icons/arrowUpLOB.svg';

import { SquareLOB } from '@/assets/icons/squareLOB';
import { Container, Text } from './styles';
import { useTranslation } from 'react-i18next';
import { cardWorkstationEnum } from '@/features/DataCollection/enums/cards';

interface CaptionProps {
  noMargin?: boolean,
}

export function Caption({ noMargin }: CaptionProps) {
  const { t } = useTranslation();
  return (
    <Container $noMargin={noMargin}>
      <Text $weight={400} $marginRight=".5rem">
        {t(cardWorkstationEnum.Subtitle)}:
      </Text>

      <img src={arrowUpLOB} />
      <Text $weight={500}>{t(cardWorkstationEnum.Up)} 85%</Text>

      <SquareLOB $type="yellow" />
      <Text $weight={500}>{t(cardWorkstationEnum.Down)} 85%</Text>

      <img src={arrowDownLOB} />
      <Text $weight={500}>{t(cardWorkstationEnum.Down)} 75%</Text>

      <SquareLOB $type="gray" />
      <Text $weight={500} $marginRight="0">
        N/A
      </Text>
    </Container>
  );
}

import BigNumber from 'bignumber.js';
import {
  ContainerResume,
  HeaderResume,
  BodyResume,
  Title,
  ValueText,
  FooterResume,
} from './styles';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

type ResumeProps = {
  text: string;
  secondText?: string | ReactNode;
  textColor?: string;
  value: number | BigNumber;
  color: string;
  isHorizontal?: boolean;
  large?: boolean;
  gapItems?: string;
  noDecimal?: boolean;
};

export function Resume({
  text,
  secondText,
  textColor,
  color,
  value,
  isHorizontal = false,
  large = false,
  gapItems,
  noDecimal = false,
}: ResumeProps) {
  const { i18n } = useTranslation();
  const isPtBR = i18n.language === 'pt-BR' || i18n.language === 'pt';
  const decimalSeparator = isPtBR ? ',' : '.';

  const formattedValue = !noDecimal
    ? value.toFixed(2).replace('.', decimalSeparator)
    : value.toString();

  return (
    <ContainerResume
      $secondText={!!!secondText}
      $large={large}
      $isHorizontal={isHorizontal}
      style={{ background: color, height: '100%', gap: gapItems }}
    >
      <HeaderResume $large={large} $isHorizontal={isHorizontal}>
        <Title $textColor={textColor} $large={large} $isHorizontal={isHorizontal}>
          {text}
        </Title>
      </HeaderResume>

      <BodyResume $large={large} $isHorizontal={isHorizontal}>
        <ValueText $textColor={textColor} $large={large} $isHorizontal={isHorizontal}>
          {formattedValue}
        </ValueText>
      </BodyResume>

      {secondText && (
        <FooterResume
          data-testid="resume-footer"
          $textColor={textColor}
          $large={large}
          $isHorizontal={isHorizontal}
        >
          {secondText}
        </FooterResume>
      )}
    </ContainerResume>
  );
}

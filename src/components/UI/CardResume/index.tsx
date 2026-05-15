import { BoxStyled, Footer, Title, Value } from './styles';
import { ReactNode } from 'react';

type CardResumeProps = {
  size?: 'small' | 'medium' | 'large';
  title: string;
  value: number | string;
  textFooter?: string | ReactNode;
  bgColor?: string;
  fontColor?: string;
};

export const CardResume = ({
  size = 'small',
  title,
  value,
  textFooter,
  bgColor,
  fontColor,
}: CardResumeProps) => {
  return (
    <BoxStyled $bgColor={bgColor} $fontColor={fontColor} $size={size}>
      <Title $fontColor={fontColor}>{title}</Title>
      <Value $fontColor={fontColor}>{value}</Value>
      {textFooter && <Footer $fontColor={fontColor}>{textFooter}</Footer>}
    </BoxStyled>
    // <Grid2 container>
    //   <Grid2>{title}</Grid2>
    //   <Grid2>{value}</Grid2>
    //   {textFooter && <Grid2>{textFooter}</Grid2>}
    // </Grid2>
  );
};

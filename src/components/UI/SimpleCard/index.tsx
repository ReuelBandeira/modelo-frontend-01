import { SmplCard, SmplCardTitle, SmplCardValue } from './styles';

type SimpleCardProps = {
  title: string;
  value: string;
  bgColor: string;
  color: string;
};

export function SimpleCard({ title, value, bgColor, color }: SimpleCardProps) {
  return (
    <SmplCard $bgColor={bgColor}>
      <SmplCardTitle $color={color}>{title}</SmplCardTitle>
      <SmplCardValue $color={color}>{value}</SmplCardValue>
    </SmplCard>
  );
}

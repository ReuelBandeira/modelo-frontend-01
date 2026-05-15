import { BadgeContainer } from './styles';

type BadgeProps = {
  color: string;
  text: string;
  textColor?: string;
};

export function Badge({ color, textColor, text }: BadgeProps) {
  return <BadgeContainer color={color}  textColor={textColor}>{text}</BadgeContainer>;
}

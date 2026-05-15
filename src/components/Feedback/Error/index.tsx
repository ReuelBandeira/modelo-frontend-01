import { ErrorIcon } from '@/assets/icons/errorIcon';
import { Button } from '@/components/UI';
import { useTranslation } from 'react-i18next';
import { Background, Container, ContainerInfo, Message, Title } from './styles';

interface FeedbackErrorProps {
  title: string;
  message: string;
  button?: {
    text: string;
    onClick: () => void;
  };
}

export function FeedbackError({ title, message, button }: FeedbackErrorProps) {
  const { t } = useTranslation();
  return (
    <Background>
      <Container>
        <ContainerInfo>
          <ErrorIcon />
          <Title>{t(title)}</Title>
          <Message>{t(message)}</Message>
        </ContainerInfo>
        {button && (
          <Button buttonType="simple" variant="contained" onClick={button.onClick}>
            {t(button.text)}
          </Button>
        )}
      </Container>
    </Background>
  );
}

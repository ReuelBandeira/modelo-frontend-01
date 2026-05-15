import { useTranslation } from 'react-i18next';

import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';
import {
  CardDescription,
  CardHeader,
  CardTitle,
  CardWrapper,
  ContentWrapper,
  IconWrapper,
} from './styles';
import { ChevronDown } from 'lucide-react';

interface CardProps {
  title?: string | JSX.Element;
  secondTitle?: string | ReactNode;
  description?: string | ReactNode;
  type?: 'light' | 'gray';
  children: ReactNode;
  wrapperStyles?: CSSProperties;
  titleStyles?: CSSProperties;
  descriptionStyles?: CSSProperties;
  noMarginTop?: boolean;
  defaultOpen?: boolean;
  accordion?: boolean;
  heightChange?: boolean;
}

export function Card({
  title,
  secondTitle,
  description,
  type,
  children,
  wrapperStyles,
  titleStyles,
  descriptionStyles,
  noMarginTop,
  defaultOpen = true,
  accordion = true,
  heightChange,
}: CardProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggleOpen = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (contentRef.current) {
      const resizeObserver = new ResizeObserver(() => {
        setTimeout(() => {
          setContentHeight(contentRef.current!.scrollHeight);
        }, 50);
      });

      resizeObserver.observe(contentRef.current);

      setTimeout(() => {
        if (contentRef.current) {
          setContentHeight(contentRef.current.scrollHeight);
        }
      }, 50);

      return () => resizeObserver.disconnect();
    }
  }, [heightChange, children, isOpen]);

  const shouldShowContent = accordion ? isOpen : true;

  return (
    <CardWrapper $noMarginTop={noMarginTop} type={type} style={wrapperStyles}>
      {!!title && (
        <CardHeader onClick={accordion ? toggleOpen : undefined}>
          <CardTitle
            style={titleStyles}
            $hasDescription={!!description}
            $twoTitles={!!secondTitle}
            $isOpen={isOpen}
          >
            {typeof title === 'string' ? (
              <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>{t(title)}</span>
            ) : (
              title
            )}
            {secondTitle && (
              <span style={{ fontWeight: 500, fontSize: '1rem' }}>{secondTitle}</span>
            )}
          </CardTitle>
          {accordion && (
            <IconWrapper $isOpen={isOpen}>
              <ChevronDown size={20} />
            </IconWrapper>
          )}
        </CardHeader>
      )}
      {!!description && shouldShowContent && (
        <CardDescription style={descriptionStyles}>
          {typeof description === 'string' ? t(description) : description}
        </CardDescription>
      )}
      {accordion ? (
        <ContentWrapper ref={contentRef} $isOpen={isOpen} $height={contentHeight}>
          <div>{children}</div>
        </ContentWrapper>
      ) : (
        <>{children}</>
      )}
    </CardWrapper>
  );
}

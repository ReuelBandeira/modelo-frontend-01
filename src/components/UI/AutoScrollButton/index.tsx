import { useEffect, useState } from 'react';
import { IconButton, Tooltip } from '@mui/material';
import { styled } from '@mui/system';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useTranslation } from 'react-i18next';

const ScrollButtonWrapper = styled('div')({
  position: 'fixed',
  bottom: 'calc(44.33px + 16px)',
  right: '16px',
  zIndex: 20,
  borderRadius: '6.1875rem',
  background: 'rgba(0, 80, 220, 0.06)',
});

type AutoScrollButtonProps = {
  scrollRef: React.RefObject<HTMLElement>;
};

export function AutoScrollButton({ scrollRef }: AutoScrollButtonProps) {
  const [scrollDown, setScrollDown] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const clientHeight = container.clientHeight;
      const scrollHeight = container.scrollHeight;
      setScrollDown(scrollTop + clientHeight < scrollHeight - 200);
    };

    container.addEventListener('scroll', handleScroll);

    const timeoutId = setTimeout(() => {
      handleScroll();
    }, 3000);

    return () => {
      clearTimeout(timeoutId);
      container.removeEventListener('scroll', handleScroll);
    };
  }, [scrollRef]);

  const handleClick = () => {
    const container = scrollRef.current;
    if (!container) return;

    container.scrollTo({
      top: scrollDown ? container.scrollHeight : 0,
      behavior: 'smooth',
    });
  };

  return (
    <ScrollButtonWrapper>
      <Tooltip
        title={scrollDown ? t('common.helpScroll.down') : t('common.helpScroll.up')}
        arrow
        placement="left"
      >
        <IconButton onClick={handleClick} color="primary">
          {scrollDown ? <KeyboardArrowDownIcon /> : <KeyboardArrowUpIcon />}
        </IconButton>
      </Tooltip>
    </ScrollButtonWrapper>
  );
}

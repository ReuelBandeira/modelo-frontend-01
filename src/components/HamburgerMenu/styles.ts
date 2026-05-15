import { Menu as MenuBase, styled } from '@mui/material';

export const HumburgerContainer = styled('div')({
  position: 'relative',
  display: 'flex',
});

export const Menu = styled(MenuBase)({
  '& div.MuiPaper-elevation': {
    borderRadius: '8px',
    boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12)',
  },
  '& .MuiList-root': {
    maxWidth: '509px',
    height: 'fit-content',
    padding: '0',
  },
});

type MenuContainerProps = {
  $count: number;
};

export const MenuContainer = styled('div')<MenuContainerProps>(
  ({ theme, $count }) => ({
    padding: '1rem',
    backgroundColor: theme.palette.cardsSelection.bgNavigationTop,

    display: 'grid',
    gridTemplateColumns: `repeat(${$count >= 3 ? '3' : $count.toString()}, 147px)`,
    gap: '1rem',
    width: 'min-content',
  })
);

import { styled } from '@mui/material';

type ModuleCardProps = {
  $current: boolean;
};

export const ModuleCard = styled('div')<ModuleCardProps>(({ theme, $current }) => ({
  width: '9.1875rem',
  height: '6.3rem',
  padding: '.5rem',

  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '.5rem',

  border: $current ? `1px solid ${theme.palette.primary[500]}` : '',
  borderRadius: $current ? '.5rem' : '',

  '&:hover': {
    backgroundColor: theme.palette.cardsSelection.cardModuleHover,
    cursor: 'pointer',
    borderRadius: '.5rem',
    border: `1px solid ${theme.palette.common.white}`,
    boxShadow: '0.125rem 0.375rem 0.625rem 0px rgba(0, 80, 220, 0.20)',

    '& svg[alt="common-registration"]': {
      '& path': {
        fill: '#fff',
      },
    },
  },
}));

export const ModuleName = styled('p')<ModuleCardProps>(
  ({ theme, $current }) => ({
    fontWeight: 700,
    lineHeight: 1.3,
    fontSize: '.75rem',
    color: $current
      ? theme.palette.primary[500]
      : theme.palette.topBar?.textIconsButtons,

    textAlign: 'center',
    maxWidth: '5.75rem',
  })
);

import { Link } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import { Breadcrumbs as BreadcrumbsBase } from '@mui/material';

export const NavLink = styled(Link)(({ theme }) => ({
  textDecoration: 'none',
  fontSize: '0.875rem',
  color: theme.palette.initial.breadcrumbDesabled,

  '&:focus, &:hover, &:visited, &:link, &:active': {
    textDecoration: 'none',
  },
}));

export const Current = styled('p')(({ theme }) => ({
  fontSize: '0.875rem',
  fontWeight: 700,
  color: theme.palette.initial.breadcrumbActive,
}));

export const Breadcrumbs = styled(BreadcrumbsBase)({
  '& .MuiBreadcrumbs-separator': {
    marginInline: '.25rem',
    fontSize: '.875rem',
    color: '#4F4F4F',
  },
});

export const Wrapper = styled('div')({
  marginBottom: '1rem',
});

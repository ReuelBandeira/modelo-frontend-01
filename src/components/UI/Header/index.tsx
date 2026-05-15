import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Header as HeaderBase } from '@/components/Header';

import { Breadcrumbs, Current, NavLink, Wrapper } from './styles';

type BreadcrumbBaseProps = {
  type: 'nav' | 'current';
  title: string;
};

type BreadcrumbNavProps = BreadcrumbBaseProps & {
  type: 'nav';
  href: string;
  onClick?: () => void;
};

type BreadcrumbCurrentProps = BreadcrumbBaseProps & {
  type: 'current';
};

type BreadcrumbProps = BreadcrumbNavProps | BreadcrumbCurrentProps;

type HeaderProps = {
  title: string;
  breadcrumbs: BreadcrumbProps[];
  actions?: ReactNode;
  children?: ReactNode;
};

export function Header({ title, children, ...rest }: HeaderProps) {
  const { t } = useTranslation();

  return (
    <Wrapper>
      <HeaderBase.Container>
        <HeaderBase.About>
          <Breadcrumbs separator="-" aria-label="breadcrumb">
            {rest.breadcrumbs.map((breadcrumb, index) => {
              if (breadcrumb.type === 'nav')
                return (
                  <NavLink key={index} to={breadcrumb.href} onClick={breadcrumb.onClick}>
                    {t(breadcrumb.title)}
                  </NavLink>
                );
              return <Current key={index}>{t(breadcrumb.title)}</Current>;
            })}
          </Breadcrumbs>
          <HeaderBase.Title>{t(title)}</HeaderBase.Title>
        </HeaderBase.About>
        <HeaderBase.Actions>{rest.actions}</HeaderBase.Actions>
      </HeaderBase.Container>
      {!!children && children}
    </Wrapper>
  );
}

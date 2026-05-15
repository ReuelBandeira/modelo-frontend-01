import { MouseEvent, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { CronoanalysisIcon } from '@/assets/icons/menu/cronoanalysis';
import { DashboardIcon } from '@/assets/icons/menu/dashboard';
import { RegistersIcon } from '@/assets/icons/menu/registers';

import { ReportsIcon } from '@/assets/icons/menu/reports';
import {
  Accordion,
  AccordionDetails,
  AccordionOption,
  AccordionSummary,
  Menu,
} from '@/components/UI/MenuButton/styles';
import { Sidebar } from '@/layouts';
import { Button } from '@/layouts/styles';
import { MenuItem, Tooltip } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { AvNavIcon } from '@/assets/icons/menu/avnav';
import { isPathActive } from '@/utils/PathActive';

const sidebarIcons = (current: boolean) => ({
  cronoanalysis: <CronoanalysisIcon current={current} />,
  avnav: <AvNavIcon current={current} />,
  dashboard: <DashboardIcon current={current} />,
  registers: <RegistersIcon current={current} />,
  reports: <ReportsIcon current={current} />,
});

export type SidebarIcons = keyof ReturnType<typeof sidebarIcons>;

type MenuButtonProps = Sidebar & {
  isOpen: boolean;
  items?: any[]
};

export function MenuButton(props: MenuButtonProps) {
   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [expanded, setExpanded] = useState(true);
  const { t } = useTranslation();
  const navigate = useSafeNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const open = Boolean(anchorEl);
  function handleClick(event: MouseEvent<HTMLDivElement, globalThis.MouseEvent>) {
    if (!props.isOpen) setAnchorEl(event.currentTarget);
    else setExpanded((current) => !current);
  }

  const dashboardRoutes = useMemo(() => {
    if (props.type === 'simple') return [props.path as string];

    return [...props.items.map((item) => item.path)];
  }, [props]);

  function handleClose() {
    setAnchorEl(null);
  }

  function handleNavigate(path: string) {
    navigate(path);
    handleClose();
  }

  useEffect(() => {
    if (props.isOpen) return;
    setExpanded(props.isOpen);
  }, [props.isOpen]);

  const isCurrent = isPathActive(dashboardRoutes, currentPath, 'timeAndMotion');

  return (
    <>
      {props.type === 'accordion' && props.items.length > 0 ? (
        <>
          <Tooltip
            arrow
            placement="right"
            title={props.isOpen === false && open === false ? t(props.title) : ''}
          >
            <Accordion expanded={expanded} disableGutters onClick={handleClick}>
              <AccordionSummary
                $isExpanded={expanded || open}
                $isCurrent={isCurrent}
                expandIcon={props.isOpen ? <ExpandMoreIcon /> : undefined}
              >
                {
                  sidebarIcons(isCurrent)[props.iconName]
                }
                {t(props.title)}
              </AccordionSummary>
              {props.isOpen && (
                <AccordionDetails>
                  {props.items.map((item, index) => (
                    <AccordionOption
                      key={index}
                      $isOpen={props.isOpen}
                      onClick={() => handleNavigate(item.path)}
                    >
                      {t(item.title)}
                    </AccordionOption>
                  ))}
                </AccordionDetails>
              )}
            </Accordion>
          </Tooltip>
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            MenuListProps={{ 'aria-labelledby': 'basic-button' }}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            slotProps={{ paper: { style: { marginLeft: '.625rem' } } }}
          >
            {props.items.map((item, index) => (
              <MenuItem key={index} onClick={() => handleNavigate(item.path)}>
                {t(item.title)}
              </MenuItem>
            ))}
          </Menu>
        </>
      ) : (
        <Tooltip
          placement="right"
          arrow
          title={props.isOpen === false && open === false ? t(props.title) : ''}
        >
          <Button
            variant="contained"
            $open={props.isOpen}
            $current={isCurrent}
            onClick={() => handleNavigate(props.type === 'simple' && props.path ? props.path : '')}
          >
            {
              sidebarIcons(isCurrent)[props.iconName]
            }
            {t(props.title)}
          </Button>
        </Tooltip>
      )}
    </>
  );
}

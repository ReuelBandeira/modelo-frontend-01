// import { MouseEvent, useEffect, useMemo, useState } from 'react';
// import { useTranslation } from 'react-i18next';

// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// import {
//   Accordion,
//   AccordionDetails,
//   AccordionOption,
//   AccordionSummary,
//   Menu,
// } from '@/components/UI/AccordionButton/styles';
// import { Sidebar } from '@/layouts';
// import { Button } from '@/layouts/styles';
// import { MenuItem, Tooltip } from '@mui/material';
// import { useLocation, useNavigate } from 'react-router-dom';

// interface AccordionButtonProps extends Sidebar {
//   isOpen: boolean;
//   isActive: boolean;
// }

// export function AccordionButton({
//   isOpen,
//   isActive,
//   title,
//   icon,
//   items,
//   path,
//   iconCurrent,
// }: AccordionButtonProps) {
//   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
//   const [expanded, setExpanded] = useState(true);
//   const { t } = useTranslation();
//   const navigate = useSafeNavigate();
//   const location = useLocation();
//   const currentPath = location.pathname;

//   const open = Boolean(anchorEl);
//   function handleClick(event: MouseEvent<HTMLDivElement, globalThis.MouseEvent>) {
//     if (!isOpen) setAnchorEl(event.currentTarget);
//     else setExpanded((current) => !current);
//   }

//   const dashboardRoutes = useMemo(() => {
//     if (items.length === 0) return [path as string];

//     return items.map((item) => item.path);
//   }, [items, path]);

//   function handleNavigate(path: string) {
//     navigate(path);
//   }

//   useEffect(() => {
//     if (isOpen) return;
//     setExpanded(isOpen);
//   }, [isOpen]);

//   return (
//     <>
//       {items.length > 0 ? (
//         <div
//           onMouseEnter={(event) => {
//             if (!isOpen) setAnchorEl(event.currentTarget);
//           }}
//           onMouseLeave={() => {
//             if (!isOpen) setAnchorEl(null);
//           }}
//         >
//           <Accordion
//             expanded={expanded}
//             disableGutters
//             $isOpen={isOpen}
//             $isActive={isActive}
//             $isOpenMenu={open}
//             onClick={isOpen ? handleClick : () => null}
//           >
//             <AccordionSummary expandIcon={isOpen ? <ExpandMoreIcon /> : undefined}>
//               {dashboardRoutes.find((route) => currentPath.includes(route)) ? iconCurrent : icon}
//               {isOpen ? t(title) : ''}
//             </AccordionSummary>
//             {isOpen && (
//               <AccordionDetails>
//                 {items.map((item, index) => (
//                   <AccordionOption
//                     key={index}
//                     $isOpen={isOpen}
//                     onClick={() => handleNavigate(item.path)}
//                   >
//                     {item.title}
//                   </AccordionOption>
//                 ))}
//               </AccordionDetails>
//             )}
//           </Accordion>
//           <Menu
//             id="basic-menu"
//             anchorEl={anchorEl}
//             open={open}
//             onClose={() => setAnchorEl(null)}
//             MenuListProps={{
//               'aria-labelledby': 'basic-button',
//               onMouseLeave: () => setAnchorEl(null),
//             }}
//             anchorOrigin={{
//               vertical: 'top',
//               horizontal: 'right',
//             }}
//             transformOrigin={{
//               vertical: 'top',
//               horizontal: 'left',
//             }}
//             slotProps={{
//               paper: {
//                 style: {
//                   marginLeft: '.875rem',
//                 },
//               },
//             }}
//           >
//             {items.map((item, index) => (
//               <MenuItem key={index} onClick={() => handleNavigate(item.path)}>
//                 {item.title}
//               </MenuItem>
//             ))}
//           </Menu>
//         </div>
//       ) : (
//         <Tooltip placement="right" title={isOpen === false && open === false ? t(title) : ''}>
//           <Button variant="contained" $open={isOpen} onClick={() => handleNavigate(path ?? '')}>
//             {icon}
//             {isOpen ? t(title) : ''}
//           </Button>
//         </Tooltip>
//       )}
//     </>
//   );
// }

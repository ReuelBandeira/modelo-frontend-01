// import {
//   Divider as DividerBase,
//   Menu as MenuBase,
//   MenuItem,
//   styled,
//   Tab,
//   Tabs,
//   Typography,
// } from '@mui/material';

// export const Menu = styled(MenuBase)({
//   '& div.MuiPaper-elevation': {
//     borderRadius: '8px',
//     boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12)',
//   },
//   '& .MuiList-root': {
//     padding: 0,
//   },
// });

// export const Title = styled('p')(({ theme }) => ({
//   textAlign: 'center',
//   fontFamily: "'Inter', sans-serif",
//   fontSize: '0.875rem',
//   color:
//     theme.palette.mode === 'dark'
//       ? theme.palette.common.white
//       : theme.palette.grey[500],

//   fontWeight: 700,
//   lineHeight: 1.3,
// }));

// export const NotificationMenuContainer = styled('div')(({ theme }) => ({
//   backgroundColor:
//     theme.palette.mode === 'dark' ? '#141414' : theme.palette.common.white,
//   gap: '1.125rem',
//   display: 'flex',
//   flexDirection: 'column',
//   paddingBlock: '1rem',
// }));

// export const Divider = styled(DividerBase)({
//   backgroundColor: '#D1D1D1',
//   marginInline: '1rem',
// });

// export const NotificationTabs = styled(Tabs)(({ theme }) => ({
//   height: '1.1875rem',
//   minHeight: '1.1875rem',
//   marginBottom: '1rem',
//   marginLeft: '0.875rem',
//   '& .MuiTab-root': {
//     color:
//       theme.palette.mode === 'dark'
//         ? theme.palette.common.white
//         : theme.palette.grey[300],
//     textTransform: 'none',
//   },
//   '& .Mui-selected': {
//     color: `${theme.colors.inputs['digit-stroke']} !important`,
//   },
//   '& .MuiTabs-indicator': {
//     height: '0.0625rem',
//     backgroundColor:
//       theme.palette.mode === 'dark'
//         ? theme.palette.primary[300]
//         : theme.palette.primary[500],
//   },
//   '& .MuiButtonBase-root': {
//     minWidth: '2.8125rem',
//     '& + .MuiButtonBase-root': {
//       marginLeft: '1.25rem',
//     },
//   },
//   '& .MuiTabs-flexContainer': {
//     paddingInline: '0.875rem',
//   },
// }));

// export const NotificationTab = styled(Tab)({
//   fontSize: '0.75rem',
//   height: '1.125rem',
//   minHeight: '1.125rem',
//   paddingBlock: '0px 0.125rem',
//   paddingInline: '0.21875rem',
//   lineHeight: 1.3,
// });

// export const NotificationList = styled('div')({
//   maxHeight: 300,
//   overflowY: 'auto',
//   marginRight: '0.4375rem',
//   paddingBottom: '0.75rem',

//   '& div[role="tabpanel"]': {
//     paddingTop: '0.125rem',

//     '&:has(li:first-child:hover)': {
//       paddingTop: '0px',
//     },
//   },

//   '&::-webkit-scrollbar': {
//     width: '0.375rem',
//   },
//   '&::-webkit-scrollbar-track': {
//     background: 'transparent',
//     borderRadius: '0px',
//   },

//   '&::-webkit-scrollbar-thumb': {
//     background: '#D9D9D9',
//     borderRadius: '1.25rem',
//   },

//   '&::-webkit-scrollbar-thumb:hover': {
//     background: '#D1D1D1',
//   },
// });

// export const NotificationTitle = styled(Typography)<{ $recent: boolean }>(
//   ({ theme }) =>
//     ({ $recent }) => {
//       return {
//         color:
//           theme.palette.mode === 'dark'
//             ? $recent
//               ? theme.palette.primary[300]
//               : theme.palette.common.white
//             : $recent
//               ? theme.palette.primary[500]
//               : theme.palette.grey[500],

//         fontSize: '0.875rem',
//         fontWeight: 500,
//         lineHeight: 1.3,

//         whiteSpace: 'nowrap',
//         overflow: 'hidden',
//         textOverflow: 'ellipsis',
//         maxWidth: '75%',
//       };
//     }
// );

// export const CircleNotification = styled('div')(({ theme }) => ({
//   width: '0.5rem',
//   height: '0.5rem',
//   borderRadius: '50%',
//   backgroundColor:
//     theme.palette.mode === 'dark'
//       ? theme.palette.primary[300]
//       : theme.palette.primary[500],
// }));

// export const DateContainer = styled('div')({
//   display: 'flex',
//   flexDirection: 'row',
//   alignItems: 'center',
//   gap: '0.25rem',
// });

// export const NotificationDate = styled(Typography)(({ theme }) => ({
//   color:
//     theme.palette.mode === 'dark'
//       ? theme.palette.common.white
//       : theme.palette.grey[500],
//   fontSize: '0.75rem',
//   fontWeight: 400,
//   lineHeight: 1.3,
// }));

// export const StyledDescription = styled(Typography)(({ theme }) => ({
//   color:
//     theme.palette.mode === 'dark'
//       ? theme.palette.common.white
//       : theme.palette.grey[500],
//   whiteSpace: 'break-spaces',
//   fontSize: '0.75rem',
//   fontWeight: 400,
//   lineHeight: 1.3,

//   marginTop: '0.375rem',

//   display: '-webkit-box',
//   WebkitLineClamp: 2,
//   WebkitBoxOrient: 'vertical',
//   overflow: 'hidden',
//   textOverflow: 'ellipsis',
// }));

// export const NotificationSubtitle = styled(Typography)(({ theme }) => ({
//   color:
//     theme.palette.mode === 'dark'
//       ? theme.palette.common.white
//       : theme.palette.grey[500],
//   fontSize: '0.75rem',
//   fontWeight: 500,
//   lineHeight: 1.3,
//   marginTop: '0.25rem',

//   whiteSpace: 'nowrap',
//   overflow: 'hidden',
//   textOverflow: 'ellipsis',
//   maxWidth: '100%',

//   [theme.breakpoints.down('sm')]: {
//     fontSize: '0.625rem',
//   },
// }));

// export const NotificationItem = styled(MenuItem)(({ theme }) => ({
//   boxSizing: 'border-box',
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'flex-start',
//   gap: 4,
//   textOverflow: 'ellipsis',
//   borderRadius: '0.5rem',
//   transition: 'box-shadow 0.2s ease-in-out, background-color 0.2s ease-in-out',

//   marginLeft: '1rem',
//   marginRight: '0.8125rem',

//   '&:hover': {
//     backgroundColor:
//       theme.palette.mode === 'dark'
//         ? theme.palette.extraNeutral['02']
//         : theme.palette.common.white,
//     boxShadow: '0.125rem 0.375rem 0.625rem 0px rgba(0, 80, 220, 0.20)',
//     border: '0.0625rem solid #FFF',

//     marginLeft: '0.9375rem',
//     marginRight: '0.75rem',
//   },

//   '& + &': {
//     marginTop: '1.25rem',

//     '&:hover': {
//       marginTop: '1.125rem',
//     },
//   },
// }));

// export const BadgetContainer = styled('div')({
//   position: 'relative',
//   display: 'flex',
// });

// export const Badget = styled('div')<{ $hasRecent: boolean }>(({
//   $hasRecent,
// }) => {
//   return {
//     display: $hasRecent ? 'flex' : 'none',
//     justifyContent: $hasRecent ? 'center' : '',
//     alignItems: $hasRecent ? 'center' : '',
//     position: 'absolute',
//     top: '-1px',
//     right: '-2px',
//     width: '0.875rem',
//     height: '0.875rem',
//     backgroundColor: '#C21D27',

//     borderRadius: '50%',
//   };
// });

// export const BadgetText = styled('span')({
//   color: '#ffffff',

//   fontFamily: "'Inter', sans-serif",
//   fontSize: '.5625rem',
//   fontWeight: 700,
//   lineHeight: 1.3,
// });

// export const EmptyResult = styled('div')({
//   width: '100%',
//   height: '11.3125rem',

//   fontFamily: "'Inter', sans-serif",
//   fontSize: '0.75rem',
//   fontWeight: 500,
//   lineHeight: 1.3,
//   color: '#5D5D5D',

//   textAlign: 'center',
//   alignContent: 'center',
// });

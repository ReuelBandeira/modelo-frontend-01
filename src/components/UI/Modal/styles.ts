import { Button } from '@/components/UI/Button';
import { Dialog as DialogComponents } from '@components/Dialog';
import {
  DialogProps as DialogBaseProps,
  Divider as DividerBase,
} from '@mui/material';

import styled from 'styled-components';
// import { styled as styledMUI } from '@mui/material';

interface DialogProps extends DialogBaseProps {
  $isOpenAlertSave?: boolean;
  $isOpenAlertExit?: boolean;
  $maxWidth?: string;
}

// export const Dialog = styledMUI(DialogComponents.Container)<DialogProps>`
//   opacity: ${({ $isOpenAlertExit, $isOpenAlertSave }) =>
//     !$isOpenAlertSave && !$isOpenAlertExit ? 1 : 0};

//   & div.MuiDialog-paper {
//     border-radius: 8px;
//     background: ${({ theme }) => theme.palette.modal?.background};
//     max-width: ${({ $maxWidth }) => $maxWidth ?? '55.75rem'};
//   }
// `;

export const Dialog = styled(DialogComponents.Container)<DialogProps>`
  opacity: ${({ $isOpenAlertExit, $isOpenAlertSave }) =>
    !$isOpenAlertSave && !$isOpenAlertExit ? 1 : 0};

  & div.MuiDialog-paper {
    border-radius: 8px;
    background: ${({ theme }) => theme.palette.modal?.background};
    max-width: ${({ $maxWidth }) => $maxWidth ?? '55.75rem'};
  }
`;

// export const Title = styledMUI(DialogComponents.Title)`
//   font-family: 'Inter', serif !important;
//   font-weight: 700 !important;
//   font-size: 2rem !important;
//   line-height: 2.4rem !important;
//   color: ${({ theme }) => theme.palette.initial?.title01Top};

//   padding: 1.5rem !important;
// `;

export const Title = styled(DialogComponents.Title)`
  font-family: 'Inter', serif !important;
  font-weight: 700 !important;
  font-size: 2rem !important;
  line-height: 2.4rem !important;
  color: ${({ theme }) => theme.palette.initial?.title01Top};

  padding: 1.5rem !important;
`;

export const Actions = styled(DialogComponents.Actions)`
  padding: 0 !important;
  gap: 0.75rem;
`;

// export const Divider = styledMUI(DividerBase)`
//   margin-bottom: 1.5rem !important;
//   background: ${({ theme }) => theme.palette.modal?.line};
// `;

export const Divider = styled(DividerBase)`
  margin-bottom: 1.5rem !important;
  background: ${({ theme }) => theme.palette.modal?.line};
`;

export const EditButton = styled(Button)`
  position: absolute !important;
  top: 1.5rem !important;
  right: 1.5rem !important;
`;

import { Button } from '@/components/UI';
import CloseIconBase from '@mui/icons-material/Close';
import { Dialog as DialogBase, DialogContent, styled } from '@mui/material';

export const Dialog = styled(DialogBase)`
  .MuiPaper-root {
    border-radius: 8px;
    box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.12);

    background: #f6f6f6;
  }
`;

export const Content = styled(DialogContent)`
  display: flex;
  align-items: center;
  flex-direction: column;

  width: 27.5rem;
  padding: 3.75rem !important;

  background: ${({ theme }) => theme.colors.screen.initial['bg-modal-card']};

  position: relative;
`;

export const ModuleContainer = styled('div')`
  display: flex;
  flex-direction: row;
  align-items: center;

  gap: 10px;
`;

export const Module = styled('h6')`
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  line-height: 1.5;
  font-size: 1rem;
  color: ${({ theme }) => theme.semantic.fonts.default};
  margin: 0px;
  text-align: center;
`;

export const SubTitle = styled('p')`
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  line-height: 1.5;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.semantic.fonts.default};
  text-align: center;

  margin-top: 2rem;
`;

export const Message = styled('p')`
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.screen.modal.font};
  text-align: center;

  margin-top: 1rem;
  width: 100%;

  white-space: normal;
  word-wrap: break-word;
  overflow-wrap: break-word;

  & + & {
    margin-top: 12px;
  }
`;

export const CloseIcon = styled(CloseIconBase)`
  color: ${({ theme }) => theme.colors.screen.modal.font};
  position: absolute;
  top: 23px;
  right: 28px;

  &:hover {
    cursor: pointer;
  }
`;

export const Link = styled('p')`
  font-size: 0.875rem;
  text-decoration: underline;
  line-height: 100%;
  color: ${({ theme }) => theme.semantic.fonts['brandcolor-primary']};
  margin-top: 1rem;

  cursor: pointer;

  max-width: calc(440px - 120px);
  width: fit-content;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  & + & {
    margin-top: 0.5rem;
  }
`;

export const LinkGroup = styled('div')`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const AccessButton = styled(Button)`
  margin-top: 2rem;
`;

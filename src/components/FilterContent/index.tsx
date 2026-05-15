/* eslint-disable @typescript-eslint/no-explicit-any */
import styled from 'styled-components';

import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from 'react-i18next';

export const Content = styled.div`
  display: flex;
  padding: 0.5rem 1rem;
  align-items: center;
  gap: 0.5rem;

  border-radius: 16px;
  border: 1px solid #d1d1d1;
  background: #e7e7e7;

  color: #454545;
  font-family: 'Inter', serif;
  font-size: 0.75rem;
  font-style: normal;
  font-weight: 400;
  line-height: 130%;

  svg {
    font-size: 1rem;
    cursor: pointer;
  }
`;

interface FilterContentProps {
  field: string;
  value: string;
  onClose: () => void;
  conditions?: Record<string, any>;
}

export function FilterContent({ field, value, onClose, conditions }: FilterContentProps) {
  const { t } = useTranslation();

  return (
    <Content>
      {t(field)}
      {' - '}
      {conditions ? t(conditions[value] ?? '') : value} <CloseIcon onClick={onClose} />
    </Content>
  );
}

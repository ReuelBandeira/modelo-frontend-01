import { render, screen } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { HeaderCommon } from './index';
import { themeOptions } from '../../test-utils/mocks/themeMock';
import { CronoAnalysisStatusEnum } from '@/enums/status';
import { mockResponseGetCronoanalysisContent } from '@/test-utils/mocks/GetCronoanalysisContent';

vi.mock('../UI/Tag', () => ({
  Tag: ({ children }: { children: React.ReactNode }) => <div data-testid="tag">{children}</div>,
}));

vi.mock('@/hooks/useStatus', () => ({
  useStatus: () => ({
    STATUS_CRONO: {
      [CronoAnalysisStatusEnum.CollectingData]: 'Coletando Dados',
    },
  }),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => {
      if (key === 'common.header.center') return 'Centro';
      if (key === 'common.header.dateCreate') return 'Data de Criação';
      return key;
    },
    i18n: {
      language: 'pt-BR',
    },
  }),
}));

describe('HeaderCommon Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it('deve renderizar as Tags com os dados corretos quando a prop "data" for fornecida', () => {
    const mockData = mockResponseGetCronoanalysisContent;

    render(<HeaderCommon data={mockData} />, { wrapper: TestWrapper });
    
    const tags = screen.getAllByTestId('tag');
    expect(tags).toHaveLength(4);
    
    expect(tags[0]).toHaveTextContent('');
    expect(tags[1]).toHaveTextContent(/ID:\d+\s+Rev\..+/);
    expect(tags[2]).toHaveTextContent('Centro: Manaus');
    expect(tags[3]).toHaveTextContent('Data de Criação: 01/06/2024');
  });
});

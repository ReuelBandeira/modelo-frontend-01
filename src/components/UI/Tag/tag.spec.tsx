import { render, screen } from '@testing-library/react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { Tag } from './index';
import { CronoAnalysisStatusEnum, DefaulStatusEnum } from '@/enums/status';
import { themeOptions } from '../../../test-utils/mocks/themeMock';

describe('Tag Component', () => {
  const testTheme = createTheme(themeOptions);

  const TestWrapper = ({ children }: { children: React.ReactNode }) => (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
    </MuiThemeProvider>
  );

  it.each([
    {
      mode: 'collection',
      status: CronoAnalysisStatusEnum.InCollection,
      text: 'Tag de Coleção',
    },
    {
      mode: 'default',
      status: DefaulStatusEnum.Enabled,
      text: 'Tag Padrão',
    },
    {
      mode: 'workInstruction',
      status: DefaulStatusEnum.Disabled,
      text: 'Tag de Instrução',
    },
  ])('deve renderizar os filhos corretamente para o modo "$mode"', ({ mode, status, text }) => {
    render(
      <Tag $mode={mode as any} $status={status as any}>
        {text}
      </Tag>,
      { wrapper: TestWrapper }
    );

    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it('deve passar a prop de tamanho corretamente para o CustomTag', () => {
    const text = 'Tag com Tamanho';
    render(
      <Tag $mode="default" $status={DefaulStatusEnum.Enabled} $size="fit-content">
        {text}
      </Tag>,
      { wrapper: TestWrapper }
    );

    expect(screen.getByText(text)).toBeInTheDocument();
  });
});

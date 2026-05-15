import { render, screen, waitFor } from '@testing-library/react';
import { FormProvider, useForm } from 'react-hook-form';
import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (k: string) => k }),
}));

vi.mock('@/features/WorkInstructions/Form/components/InstructionsList/style', () => ({
  Container: ({ children }: any) => <div data-testid="container">{children}</div>,
}));
vi.mock(
  '@/features/WorkInstructions/Form/components/InstructionsList/EmptyList/style',
  () => ({
    EmptyStateContainer: ({ children }: any) => (
      <div data-testid="empty-container">{children}</div>
    ),
    EmptyStateDescription: ({ children }: any) => (
      <div data-testid="empty-description">{children}</div>
    ),
    BoldDescription: ({ children }: any) => <strong>{children}</strong>,
  })
);

vi.mock('@/assets/icons/noItems', () => ({
  NoItemsIcon: () => <span data-testid="no-items-icon" />,
}));

vi.mock('@components/Table', () => {
  const Content = ({ children }: any) => <div data-testid="table-content">{children}</div>;
  const Head = ({ children }: any) => <div data-testid="table-head">{children}</div>;
  const Body = ({ children }: any) => <div data-testid="table-body">{children}</div>;
  const Row = ({ children }: any) => <div role="row">{children}</div>;
  const Cell = ({ children, ...rest }: any) => (
    <div role="cell" {...rest}>
      {children}
    </div>
  );
  return { Table: { Content, Head, Body, Row, Cell } };
});

vi.mock('@mui/material', async () => {
  const actual = await vi.importActual<any>('@mui/material');
  return {
    ...actual,
    Box: ({ children, sx }: any) => (
      <div data-testid="mui-box" style={sx as React.CSSProperties}>
        {children}
      </div>
    ),
  };
});

const rowSpy = vi.fn((props: any) => (
  <div data-testid="op-row" data-index={props.index}>
    row-{props.index}
  </div>
));
vi.mock('./tableRow', () => ({
  OperationListTableRow: (props: any) => rowSpy(props),
}));

import { OperationList } from './index';

const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const methods = useForm<any>({
    defaultValues: { operations: [] },
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('OperationList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renderiza empty state quando não há operações em fields', () => {
    render(
      <OperationList
        operations={[]}
        setOperations={() => {}}
        onRefresh={() => {}}
        onJumpToTime={() => {}}
        maskKey="1"
      />,
      { wrapper: Wrapper }
    );

    expect(
      screen.getByText('avnav.classification.operations.table.order')
    ).toBeInTheDocument();
    expect(
      screen.getByText('avnav.classification.operations.table.typeOperation')
    ).toBeInTheDocument();
    expect(
      screen.getByText('avnav.classification.operations.table.classification')
    ).toBeInTheDocument();
    expect(
      screen.getByText('avnav.classification.operations.table.workZone')
    ).toBeInTheDocument();
    expect(
      screen.getByText('avnav.classification.operations.table.startTime')
    ).toBeInTheDocument();
    expect(
      screen.getByText('avnav.classification.operations.table.endTime')
    ).toBeInTheDocument();
    expect(
      screen.getByText('avnav.classification.operations.table.totalTime')
    ).toBeInTheDocument();
    expect(
      screen.getByText('avnav.classification.operations.table.description')
    ).toBeInTheDocument();
    expect(
      screen.getByText('avnav.classification.operations.table.actions.name')
    ).toBeInTheDocument();

    expect(screen.getByTestId('empty-container')).toBeInTheDocument();
    expect(screen.getByTestId('empty-description')).toBeInTheDocument();
    expect(screen.getByTestId('no-items-icon')).toBeInTheDocument();

    expect(screen.queryAllByTestId('op-row')).toHaveLength(0);

    const box = screen.getByTestId('mui-box');
    expect(box).toHaveStyle({ overflowY: 'visible', overflowX: 'hidden' });
  });

  it('quando recebe `operations` (e fields estão vazios), reseta o form e renderiza uma linha por operação', async () => {
    const ops = [
      { id: 'a1', order: 1 },
      { id: 'a2', order: 2 },
      { id: 'a3', order: 3 },
    ];

    render(
      <OperationList
        operations={ops as any[]}
        setOperations={() => {}}
        onRefresh={() => {}}
        onJumpToTime={() => {}}
        maskKey="2"
      />,
      { wrapper: Wrapper }
    );

    await waitFor(() => {
      const rows = screen.getAllByTestId('op-row');
      expect(rows).toHaveLength(ops.length);
    });

    expect(rowSpy).toHaveBeenCalledTimes(ops.length);

    const firstCallArgs = rowSpy.mock.calls[0][0];
    expect(firstCallArgs.maskKey).toBe('2');
    expect(typeof firstCallArgs.update).toBe('function');
    expect(typeof firstCallArgs.remove).toBe('function');
    expect(typeof firstCallArgs.insert).toBe('function');
    expect(typeof firstCallArgs.append).toBe('function');
  });

  it('ativa scroll quando fields.length > 15 (maxHeight=840px, overflowY=auto)', async () => {
    const many = Array.from({ length: 16 }).map((_, i) => ({ id: `op-${i}`, order: i + 1 }));

    render(
      <OperationList
        operations={many as any[]}
        setOperations={() => {}}
        onRefresh={() => {}}
        onJumpToTime={() => {}}
        maskKey="1"
      />,
      { wrapper: Wrapper }
    );

    await waitFor(() => {
      const rows = screen.getAllByTestId('op-row');
      expect(rows).toHaveLength(16);
    });

    const box = screen.getByTestId('mui-box');
    expect(box).toHaveStyle({ maxHeight: '840px', overflowY: 'auto', overflowX: 'hidden' });
  });
});

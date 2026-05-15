import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Table, TableProps } from './index';

vi.mock('@/components/Table', async (importOriginal) => {
  const original = await importOriginal<any>();
  return {
    ...original,
    Table: {
      ...original.Table,
      Container: ({ children }: { children: React.ReactNode }) => (
        <div data-testid="table-container">{children}</div>
      ),
      Content: ({ children }: { children: React.ReactNode }) => (
        <table data-testid="table-content">{children}</table>
      ),
      Head: ({ children }: { children: React.ReactNode }) => (
        <thead data-testid="table-head">{children}</thead>
      ),
      Body: ({ children }: { children: React.ReactNode }) => (
        <tbody data-testid="table-body">{children}</tbody>
      ),
      Row: ({ children }: { children: React.ReactNode }) => (
        <tr data-testid="table-row">{children}</tr>
      ),
      Cell: ({ children }: { children: React.ReactNode }) => <td>{children}</td>,
      Pagination: (props: any) => (
        <div data-testid="table-pagination">{`Página: ${props.page + 1}`}</div>
      ),
    },
  };
});

describe('Componente Table (Orquestrador)', () => {
  const mockHeaders: TableProps['headers'] = [{ children: 'Header 1' }, { children: 'Header 2' }];
  const mockData: TableProps['data'] = [
    [{ children: 'Célula A1' }, { children: 'Célula B1' }],
    [{ children: 'Célula A2' }, { children: 'Célula B2' }],
  ];
  const mockSkeleton: TableProps['skeleton'] = {
    rows: 5,
    columns: [{}, {}],
  };

  it('deve renderizar os cabeçalhos e os dados quando não estiver carregando', () => {
    render(<Table headers={mockHeaders} data={mockData} isLoading={false} />);

    expect(screen.getByText('Header 1')).toBeInTheDocument();
    expect(screen.getByText('Célula A1')).toBeInTheDocument();
    expect(screen.getByText('Célula B2')).toBeInTheDocument();

    expect(screen.queryByTestId('skeleton-row')).toBeNull();
  });

  it('deve renderizar o skeleton quando isLoading for true', () => {
    render(
      <Table headers={mockHeaders} data={mockData} isLoading={true} skeleton={mockSkeleton} />
    );

    expect(screen.queryByText('Célula A1')).toBeNull();

    expect(screen.getAllByTestId('table-row')).toHaveLength(mockSkeleton.rows + 1);

    expect(screen.queryByTestId('table-pagination')).toBeNull();
  });

  it('deve renderizar o componente de estado vazio quando os dados estiverem vazios', () => {
    const emptyStateComponent = <div>Nenhum dado encontrado</div>;
    render(<Table headers={mockHeaders} data={[]} isLoading={false} empty={emptyStateComponent} />);

    expect(screen.getByText('Nenhum dado encontrado')).toBeInTheDocument();
  });

  it('deve renderizar a paginação quando os dados de paginação forem fornecidos e não estiver carregando', () => {
    const paginationProps: TableProps['pagination'] = {
      count: 100,
      page: 2,
      rowsPerPage: 10,
      onPageChange: vi.fn(),
    };
    render(
      <Table headers={mockHeaders} data={mockData} isLoading={false} pagination={paginationProps} />
    );

    const pagination = screen.getByTestId('table-pagination');
    expect(pagination).toBeInTheDocument();

    expect(pagination).toHaveTextContent('Página: 3');
  });
});

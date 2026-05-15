import { Skeleton } from '@mui/material';

import { Table } from '@components/Table';

export function InstructionsListTableSkeleton() {
  return (
    <>
      {Array.from({ length: 2 }).map((_, index) => (
        <Table.Row key={index}>
          <Table.Cell>
            <Skeleton animation="wave" width={'4rem'} height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center">
            <Skeleton animation="wave" width={'8rem'} height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center">
            <Skeleton animation="wave" width={'auto'} height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center">
            <Skeleton animation="wave" width={'8rem'} height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center">
            <Skeleton animation="wave" width={'8rem'} height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center">
            <Skeleton animation="wave" width={'8rem'} height={'1.5rem'} />
          </Table.Cell>
        </Table.Row>
      ))}
    </>
  );
}

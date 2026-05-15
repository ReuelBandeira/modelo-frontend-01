import { Skeleton } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import * as yup from 'yup';

import { Table } from '@components/Table';

export function RequestsTableSkeleton() {
  const [searchParams] = useSearchParams();

  const pageLimit = yup
    .number()
    .transform((value) => {
      let converted = isNaN(value) ? undefined : Number(value);
      if (!Number.isNaN(converted) && Number(converted) <= 10) converted = 10;
      else if (!Number.isNaN(converted) && Number(converted) <= 15) converted = 15;
      else if (!Number.isNaN(converted) && Number(converted) <= 20) converted = 20;
      else if (!Number.isNaN(converted) && Number(converted) <= 25) converted = 25;
      return converted ?? 10;
    })
    .validateSync(searchParams.get('limit') ?? 10);
  return (
    <>
      {Array.from({ length: pageLimit ?? 10 }).map((_, index) => (
        <Table.Row key={index}>
          <Table.Cell align="left" sx={{ height: '3.083125rem' }}>
            <Skeleton animation="wave" width={'22.5rem'} height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center" sx={{ width: '12.5rem', height: '3.083125rem' }}>
            <Skeleton animation="wave" width={'12.5rem'} height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center" sx={{ width: '12.5rem', height: '3.083125rem' }}>
            <Skeleton animation="wave" height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center" sx={{ width: '12.8125rem', height: '3.083125rem' }}>
            <Skeleton animation="wave" height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center" sx={{ width: '12.8125rem', height: '3.083125rem' }}>
            <Skeleton animation="wave" height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center" sx={{ width: '12.8125rem', height: '3.083125rem' }}>
            <Skeleton animation="wave" height={'1.5rem'} />
          </Table.Cell>
          <Table.Cell align="center" sx={{ width: '4.125rem', height: '3.083125rem' }}>
            <Skeleton animation="wave" height={'1.5rem'} />
          </Table.Cell>
        </Table.Row>
      ))}
    </>
  );
}

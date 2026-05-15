import { CollectionsHeader } from './Header';
import { Container } from './styles';

import { Caption } from '@/features/Collections/components/List/components/Caption';
import { CollectionFilter } from './Filters';
import { CollectionsTable } from './Table';

export function Collections() {
  return (
    <Container>
      <CollectionsHeader />
      <CollectionFilter />
      <Caption />
      <CollectionsTable />
    </Container>
  );
}

import { WorkInstructionRegistersFilters } from '@/features/WorkInstructions/Registers/components/Filters';
import { WorkInstructionRegistersHeader } from '@/features/WorkInstructions/Registers/components/Header';
import { WorkInstructionRegistersList } from '@/features/WorkInstructions/Registers/components/List';

import { Container } from './styles';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';

export function WorkInstructionRegisters() {
  const navigate = useSafeNavigate();

  function handleCreate() {
    navigate('/work-instruction/create/cronid=/duplicate=');
  }

  function handleView(id: number) {
    navigate(`/work-instruction/view/cronid=${id}`, { state: { id } });
  }

  function handleEdit(id: number) {
    navigate(`/work-instruction/edit/cronid=${id}`, { state: { id } });
  }

  function handleDuplicate(id: number) {
    navigate(`/work-instruction/create/cronid=${id}/duplicate=true`, { state: { id, isDuplicate: true } });
  }

  return (
    <Container>
      <WorkInstructionRegistersHeader onCreate={handleCreate} />
      <WorkInstructionRegistersFilters />
      <WorkInstructionRegistersList
        onCreate={handleCreate}
        onEdit={(id) => handleEdit(id)}
        onView={(id) => handleView(id)}
        onDuplicate={(id) => handleDuplicate(id)}
      />
    </Container>
  );
}

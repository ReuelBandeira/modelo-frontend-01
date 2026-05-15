import { Header } from '@/components/UI/Header';
import { HeaderBreadcrumbEnum, HeaderTitleEnum } from '@/features/WorkInstructions/Form/enums';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';

export function WorkInstructionHeader() {
  const navigate = useSafeNavigate();
  return (
    <Header
      title={HeaderTitleEnum.Create}
      breadcrumbs={[
        { type: 'nav', title: HeaderBreadcrumbEnum.Previous, href: '#', onClick: () => navigate(-1)},
        { type: 'current', title: HeaderTitleEnum.Create },
      ]}
    />
  );
}

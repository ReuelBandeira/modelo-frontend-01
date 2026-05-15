import { CommonRegistrationIcon } from '@/assets/modulos/commonRegistration';
import productionConfiguration from '@/assets/modulos/Configuracaodeproducao.svg';
import equipamentManagement from '@/assets/modulos/Gestaodeequipamentos.svg';
import hubLogo from '@/assets/modulos/Hub.svg';
import notifications from '@/assets/modulos/Notifications.svg';
import workInstruction from '@/assets/modulos/InstrucaoDeTrabalho.svg';
import timeMovements from '@/assets/modulos/Temposemovimentos.svg';
import rework from '@/assets/modulos/Retrabalho.svg';
import { useTranslation } from 'react-i18next';
import { ModuleCard, ModuleName } from './style';
import { EngineeringImprovementActionsIcon } from '@/assets/modulos/engineeringImprovementActions';

const iconsMap = {
  timeMovements,
  productionConfiguration,
  equipamentManagement,
  commonRegistrations: CommonRegistrationIcon,
  notifications,
  hubLogo,
  workInstruction,
  rework,
  pde: EngineeringImprovementActionsIcon,
} as const;

interface IHubIconsModulesProps {
  iconName: keyof typeof iconsMap;
  size?: 'normal' | 'large';
}

const HubIconsModules: React.FC<IHubIconsModulesProps> = ({ iconName, size = 'normal' }) => {
  const getIconSrc = (iconName: keyof typeof iconsMap) => {
    return iconsMap[iconName];
  };

  const IconSrc = getIconSrc(iconName);

  if (!IconSrc) {
    return <div>Icon not found</div>;
  }

  const dimensions = size === 'large' ? { width: 60, height: 60 } : { width: 30, height: 30 };

  return (
    <div>
      {typeof IconSrc === 'string' ? (
        <img src={IconSrc} alt={iconName} width={dimensions.width} height={dimensions.height} />
      ) : (
        <IconSrc />
      )}
    </div>
  );
};

interface NavButtonProps {
  iconName: keyof typeof iconsMap;
  label: string;
  path: string;
  current: boolean;
  onNavigate: (path: string) => void;
}

const NavButton: React.FC<NavButtonProps> = ({
  iconName,
  label,
  path,
  current = false,
  onNavigate,
}) => {
  const { t } = useTranslation();

  const handleNavigation = () => {
    onNavigate(path);
  };

  return (
    <ModuleCard onClick={handleNavigation} $current={current}>
      <HubIconsModules iconName={iconName} />
      <ModuleName $current={current}>{t(label)}</ModuleName>
    </ModuleCard>
  );
};

export { NavButton };

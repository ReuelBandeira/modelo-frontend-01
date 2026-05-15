import commonRegistrations from '@assets/modulos/Cadastrosgerais.svg';
import commonRegistrationsDark from '@assets/modulos/Cadastrosgeraisd.svg';
import productionConfiguration from '@assets/modulos/Configuracaodeproducao.svg';
import equipamentManagement from '@assets/modulos/Gestaodeequipamentos.svg';
import timeMovements from '@assets/modulos/Temposemovimentos.svg';
import hubLogo from '@assets/modulos/Hub.svg';
import { useRemoteTheme } from '@/hooks/useRemoteTheme';

interface HubIconsModulesProps {
  iconName: string;
  size?: 'normal' | 'large';
}

const iconsMap: { [key: string]: string } = {
  timeMovements,
  productionConfiguration,
  equipamentManagement,
  commonRegistrations,
  commonRegistrationsDark,
  hubLogo,
};

export function HubIconsModules({ iconName, size = 'normal' }: HubIconsModulesProps) {
  const { theme: useThemeContext } = useRemoteTheme();
  const { isDarkMode } = useThemeContext;

  const getIconSrc = (iconName: string, isDarkMode: boolean) => {
    if (iconName === 'commonRegistrations') {
      return isDarkMode ? commonRegistrationsDark : commonRegistrations;
    }
    return iconsMap[iconName];
  };

  const iconSrc = getIconSrc(iconName, isDarkMode);

  if (!iconSrc) {
    return <div>Icon not found</div>;
  }

  const dimensions = size === 'large' ? { width: 60, height: 60 } : { width: 30, height: 30 };

  return (
    <div>
      <img src={iconSrc} alt={iconName} width={dimensions.width} height={dimensions.height} />
    </div>
  );
}

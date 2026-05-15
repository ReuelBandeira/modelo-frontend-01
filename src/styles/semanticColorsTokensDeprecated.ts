import { DesignSystemPrimitiveColorsDeprecated } from '@/styles/primitiveTokensDeprecated';

export const handleSemanticColorsTokensDeprecated = (isDarkMode: boolean) => {
  const { colors } = DesignSystemPrimitiveColorsDeprecated;
  return {
    menu: {
      'logo-bg': isDarkMode
        ? colors['neutral-grey']['neutral-extra-02']
        : colors['neutral-grey']['neutral-bg-50'],
      'bg-button': isDarkMode
        ? colors['neutral-grey']['neutral-900']
        : colors.primary['brandcolor-500'],
      'button-hover': isDarkMode
        ? colors['neutral-grey']['neutral-extra-02']
        : colors.primary['brandcolor-600'],
      'button-option-open|selected': isDarkMode
        ? colors['neutral-grey']['neutral-extra-01']
        : colors.primary['brandcolor-700'],
      'option-hover': isDarkMode
        ? colors['neutral-grey']['neutral-extra-02']
        : colors.primary['brandcolor-900'],
    },
    screen: {
      modal: {
        font: isDarkMode
          ? colors['black-and-white'].white
          : colors['neutral-grey']['neutral-500'],
        line: isDarkMode
          ? colors['black-and-white'].white
          : colors['neutral-grey']['neutral-300'],
        'bg-modal': isDarkMode
          ? colors['neutral-grey']['neutral-extra-02']
          : colors['neutral-grey']['neutral-bg-50'],
      },
      initial: {
        'bg-screen': isDarkMode
          ? colors['neutral-grey']['neutral-extra-03']
          : colors['neutral-grey']['neutral-bg-50'],
        'title 1 - top': isDarkMode
          ? colors['black-and-white'].white
          : colors['neutral-grey']['neutral-500'],
        'subtitle - mid': isDarkMode
          ? colors['black-and-white'].white
          : colors['neutral-grey']['neutral-900'],
        'title 2 - mid': isDarkMode
          ? colors['black-and-white'].white
          : colors.primary['brandcolor-500'],
        'bg-modal-card': isDarkMode
          ? colors['neutral-grey']['neutral-extra-03']
          : colors['neutral-grey']['neutral-bg-50'],
        'breadcrumb active': isDarkMode
          ? colors.primary['brandcolor-300']
          : colors.primary['brandcolor-500'],
        'breadcrumb desabled': isDarkMode
          ? colors['neutral-grey']['neutral-300']
          : colors['neutral-grey']['neutral-600'],
      },
      table: {
        title: isDarkMode
          ? colors['neutral-grey']['neutral-extra-01']
          : colors.primary['brandcolor-500'],
        'title-divider': isDarkMode
          ? colors['neutral-grey']['neutral-extra-03']
          : colors.primary['brandcolor-700'],
        'bg-table': isDarkMode
          ? colors['neutral-grey']['neutral-900']
          : colors['black-and-white'].white,
        'divider-table': isDarkMode
          ? colors['neutral-grey']['neutral-500']
          : colors['neutral-grey']['neutral-200'],
        'light-line': isDarkMode
          ? colors['neutral-grey']['neutral-900']
          : colors['black-and-white'].white,
        'dark-line': isDarkMode
          ? colors['neutral-grey']['neutral-extra-03']
          : colors['neutral-grey']['neutral-100'],
        'font - active line': isDarkMode
          ? colors['black-and-white'].white
          : colors['neutral-grey']['neutral-600'],
        'font - inactive line': isDarkMode
          ? colors['neutral-grey']['neutral-500']
          : colors['neutral-grey']['neutral-400'],
        'light line hover': isDarkMode
          ? colors['neutral-grey']['neutral-extra-01']
          : colors['neutral-grey']['neutral-bg-50'],
        'dark line hover': isDarkMode
          ? colors['neutral-grey']['neutral-extra-01']
          : colors['neutral-grey']['neutral-200'],
      },
      card: {
        'bg-card': isDarkMode
          ? colors['neutral-grey']['neutral-900']
          : colors['black-and-white'].white,
        font: isDarkMode
          ? colors['black-and-white'].white
          : colors['neutral-grey']['neutral-500'],
        'detail-drop': isDarkMode
          ? colors['neutral-grey']['neutral-extra-03']
          : colors.primary['brandcolor-500'],
        'line-drop': isDarkMode
          ? colors['neutral-grey']['neutral-extra-01']
          : colors['neutral-grey']['neutral-bg-50'],
        'icon-drop': isDarkMode
          ? colors['neutral-grey']['neutral-bg-50']
          : colors['neutral-grey']['neutral-500'],
        'circle-drop': isDarkMode
          ? colors['neutral-grey']['neutral-extra-03']
          : colors['neutral-grey']['neutral-bg-50'],
        'line-attachment': isDarkMode
          ? colors['neutral-grey']['neutral-600']
          : colors['neutral-grey']['neutral-100'],
        'complementary-font': isDarkMode
          ? colors['neutral-grey']['neutral-900']
          : colors['neutral-grey']['neutral-900'],
      },
    },
    graphs: {
      font: isDarkMode
        ? colors['black-and-white'].white
        : colors['neutral-grey']['neutral-500'],
      bg: isDarkMode
        ? colors['neutral-grey']['neutral-900']
        : colors['black-and-white'].white,
      'bar-light': isDarkMode
        ? colors.primary['brandcolor-300']
        : colors.primary['brandcolor-300'],
      'bar-light-hover': isDarkMode
        ? colors.primary['brandcolor-200']
        : colors.primary['brandcolor-400'],
      'bar-dark': isDarkMode
        ? colors.primary['brandcolor-600']
        : colors.primary['brandcolor-600'],
      'bard-dark-hover': isDarkMode
        ? colors.primary['brandcolor-400']
        : colors.primary['brandcolor-700'],
      'line-light': isDarkMode
        ? colors.primary['brandcolor-400']
        : colors.primary['brandcolor-600'],
      'line-dark': isDarkMode
        ? colors.primary['brandcolor-700']
        : colors.primary['brandcolor-800'],
    },
    footer: {
      font: isDarkMode
        ? colors['neutral-grey']['neutral-300']
        : colors['neutral-grey']['neutral-400'],
      bg: isDarkMode
        ? colors['neutral-grey']['neutral-extra-02']
        : colors['black-and-white'].white,
      divider: isDarkMode
        ? colors['neutral-grey']['neutral-800']
        : colors['neutral-grey']['neutral-100'],
    },
    'top bar': {
      title: isDarkMode
        ? colors['black-and-white'].white
        : colors.primary['brandcolor-500'],
      divider: isDarkMode
        ? colors['neutral-grey']['neutral-800']
        : colors.primary['brandcolor-500'],
      bg: isDarkMode
        ? colors['neutral-grey']['neutral-extra-02']
        : colors['black-and-white'].white,
      'text-&-icons-buttons': isDarkMode
        ? colors['black-and-white'].white
        : colors['neutral-grey']['neutral-500'],
      'text-secundary': isDarkMode
        ? colors['neutral-grey']['neutral-300']
        : colors['neutral-grey']['neutral-400'],
      'text-terciary': isDarkMode
        ? colors['black-and-white'].white
        : colors['neutral-grey']['neutral-900'],
      'icons-menu-profile': isDarkMode
        ? colors['black-and-white'].white
        : colors['neutral-grey']['neutral-300'],
      'icon-gerais': isDarkMode
        ? colors['black-and-white'].white
        : colors['neutral-grey']['neutral-900'],
      'icon-control': isDarkMode ? colors['black-and-white'].white : '#2CA58D',
      'icon-equipamentos': isDarkMode
        ? colors['black-and-white'].white
        : '#FF8200',
      'bg-options-topbar': isDarkMode
        ? colors['neutral-grey']['neutral-extra-02']
        : colors['black-and-white'].white,
      'btn-hover': isDarkMode
        ? colors['neutral-grey']['neutral-500']
        : colors['neutral-grey']['neutral-100'],
      'cards-selection': {
        'card-module-hover': isDarkMode
          ? colors['neutral-grey']['neutral-900']
          : colors['black-and-white'].white,
        'bg-navigation-top': isDarkMode
          ? colors['neutral-grey']['neutral-extra-02']
          : colors['black-and-white'].white,
        'card-shadows-hover': isDarkMode ? '#ffffff19' : '#0051dc33',
      },
    },
    buttons: {
      'btn-primary-default': isDarkMode
        ? colors.primary['brandcolor-500']
        : colors.primary['brandcolor-500'],
      'btn-primary-hover': isDarkMode
        ? colors.primary['brandcolor-400']
        : colors.primary['brandcolor-600'],
      'btn-outline-default': isDarkMode
        ? colors['black-and-white'].white
        : colors.primary['brandcolor-500'],
      'btn-outline-hover': isDarkMode
        ? colors.primary['brandcolor-300']
        : colors.primary['brandcolor-600'],
      'btn-secundary-default': isDarkMode
        ? colors.primary['brandcolor-700']
        : colors.primary['brandcolor-700'],
      'btn-secundary-hover': isDarkMode
        ? colors.primary['brandcolor-600']
        : colors.primary['brandcolor-900'],
      'btn-square-secundary-hover': isDarkMode
        ? colors['neutral-grey']['neutral-500']
        : colors['neutral-grey']['neutral-100'],
      'btn-config-default': isDarkMode
        ? colors['neutral-grey']['neutral-800']
        : colors['black-and-white'].white,
      'btn-config-default-icon': isDarkMode
        ? colors['black-and-white'].white
        : colors['neutral-grey']['neutral-500'],
      'btn-config-open': isDarkMode
        ? colors.primary['brandcolor-400']
        : colors.primary['brandcolor-700'],
      'btn-config-hover-open': isDarkMode
        ? colors['black-and-white'].white
        : colors['black-and-white'].white,
      'btn-outline-wt': isDarkMode
        ? colors['black-and-white'].white
        : colors['black-and-white'].white,
      'btn-outilne-wt-hover': isDarkMode
        ? colors['neutral-grey']['neutral-100']
        : colors['neutral-grey']['neutral-200'],
    },
    inputs: {
      'default-font': isDarkMode
        ? colors['neutral-grey']['neutral-100']
        : colors['neutral-grey']['neutral-800'],
      'default-stroke': isDarkMode
        ? colors['neutral-grey']['neutral-300']
        : colors['neutral-grey']['neutral-300'],
      'hover-stroke': isDarkMode
        ? colors['neutral-grey']['neutral-100']
        : colors['neutral-grey']['neutral-500'],
      icons: isDarkMode
        ? colors['neutral-grey']['neutral-100']
        : colors['neutral-grey']['neutral-500'],
      'digit-fechad-font': isDarkMode
        ? colors['black-and-white'].white
        : colors['neutral-grey']['neutral-900'],
      'digit-stroke': isDarkMode
        ? colors.primary['brandcolor-300']
        : colors.primary['brandcolor-500'],
      'fechado-stroke': isDarkMode
        ? colors['neutral-grey']['neutral-300']
        : colors['neutral-grey']['neutral-300'],
      'fechado-label-bg': isDarkMode
        ? colors['neutral-grey']['neutral-extra-03']
        : colors['neutral-grey']['neutral-bg-50'],
      'label-font': isDarkMode
        ? colors['neutral-grey']['neutral-100']
        : colors['neutral-grey']['neutral-700'],
      'inative-font': isDarkMode
        ? colors['neutral-grey']['neutral-300']
        : colors['neutral-grey']['neutral-400'],
      'inative-stroke': isDarkMode
        ? colors['neutral-grey']['neutral-500']
        : colors['neutral-grey']['neutral-200'],
      'bg-optional': isDarkMode
        ? colors['neutral-grey']['neutral-900']
        : colors['black-and-white'].white,
    },
    dropdowns: {
      bg: isDarkMode
        ? colors.primary['brandcolor-600']
        : colors.primary['brandcolor-700'],
      'line-hover': isDarkMode
        ? colors.primary['brandcolor-700']
        : colors.primary['brandcolor-800'],
      'date-picker': {
        bg: isDarkMode
          ? colors['neutral-grey']['neutral-extra-02']
          : colors['black-and-white'].white,
        icons: isDarkMode
          ? colors['black-and-white'].white
          : colors['neutral-grey']['neutral-500'],
        font: isDarkMode
          ? colors['black-and-white'].white
          : colors['neutral-grey']['neutral-900'],
        'font-secundary': isDarkMode
          ? colors['black-and-white'].black
          : colors['black-and-white'].white,
        'font-terciary': isDarkMode
          ? colors['neutral-grey']['neutral-500']
          : colors['neutral-grey']['neutral-300'],
        'bg-font': isDarkMode
          ? colors.primary['brandcolor-300']
          : colors.primary['brandcolor-500'],
        'bg-select': isDarkMode ? '#4690ff3f' : '#0051dc19',
      },
    },
    stepper: {
      'bg-default': isDarkMode
        ? colors['neutral-grey']['neutral-500']
        : colors['neutral-grey']['neutral-300'],
      'bg-blue': isDarkMode
        ? colors.primary['brandcolor-300']
        : colors.primary['brandcolor-500'],
      'font-default': isDarkMode
        ? colors['neutral-grey']['neutral-500']
        : colors['neutral-grey']['neutral-400'],
      'font-active': isDarkMode
        ? colors['neutral-grey']['neutral-200']
        : colors['neutral-grey']['neutral-500'],
    },
    hub: {
      'bg-cards': isDarkMode
        ? colors['neutral-grey']['neutral-900']
        : colors['neutral-grey']['neutral-100'],
      'cards-great': isDarkMode
        ? colors['neutral-grey']['neutral-extra-02']
        : colors['black-and-white'].white,
      'cards-small': isDarkMode
        ? colors['neutral-grey']['neutral-900']
        : colors['black-and-white'].white,
      fonts: isDarkMode
        ? colors['black-and-white'].white
        : colors['neutral-grey']['neutral-500'],
      'title-font': isDarkMode
        ? colors['black-and-white'].white
        : colors['neutral-grey']['neutral-700'],
      'light-line': isDarkMode
        ? colors['neutral-grey']['neutral-extra-03']
        : colors['black-and-white'].white,
      'dark-line': isDarkMode
        ? colors['neutral-grey']['neutral-900']
        : colors['neutral-grey']['neutral-100'],
      'button-text': isDarkMode
        ? colors.primary['brandcolor-300']
        : colors.primary['brandcolor-500'],
    },
  } as const;
};

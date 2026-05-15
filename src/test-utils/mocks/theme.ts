import { Theme } from '@mui/material/styles';

export const themeMock: Theme = {
  palette: {
    mode: 'light',
    background: {
      default: '#f6f6f6',
    },
    common: {
      black: '#000000',
      white: '#FFFFFF',
    },
    grey: {
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#EEEEEE',
      300: '#E0E0E0',
      400: '#BDBDBD',
      500: '#9E9E9E',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
    },
    primary: {
      main: '#0050DC',
      500: '#0050DC',
      600: '#1B4DA4',
      700: '#0A2A61',
      800: '#0031A0',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#C1141E',
      100: '#FDEAEA',
    },
    success: {
      main: '#00B74A',
      100: '#E8F5E9',
    },
    warning: {
      main: '#FFA000',
    },
    purple: {
      main: '#9C27B0',
    },
    extraNeutral: {
      '01': '#E0E0E0',
      '02': '#F5F5F5',
      '03': '#FAFAFA',
    },
    menu: {
      buttonHover: '#0050DC',
      bgButton: '#0050DC',
      buttonOptionOpenSelected: '#0A2A61',
      optionHover: '#0031A0',
    },
    initial: {
      bgScreem: '#FAFAFA',
      title01Top: '#757575',
      breadcrumbDesabled: '#757575',
      breadcrumbActive: '#0050DC',
      title02Mid: '#0050DC',
      bgModalCard: '#FAFAFA',
      subtitleMid: '#212121',
    },
    modal: {
      font: '#757575',
      line: '#E0E0E0',
      background: '#FAFAFA',
    },
    titles: {
      title01: '#757575',
      title02: '#00B74A',
    },
    topBar: {
      title: '#0050DC',
      divider: '#0050DC',
      bg: '#FFFFFF',
      textIconsButtons: '#757575',
      textSecundary: '#212121',
      textTerciary: '#212121',
      iconsMenuProfile: '#E0E0E0',
      bgOptionsTopbar: '#FFFFFF',
    },
    card: {
      background: '#FFFFFF',
      font: '#757575',
      detailDrop: '#0050DC',
      lineDrop: '#FAFAFA',
    },
    inputs: {
      digitStroke: '#0050DC',
      defaultStroke: '#E0E0E0',
    },
    dropdowns: {
      bg: '#0050DC',
      lineHover: '#0031A0',
    },
    table: {
      title: '#0050DC',
      titleDivider: '#0050DC',
      bgTable: '#FFFFFF',
      dividerTable: '#E0E0E0',
      darkLine: '#FAFAFA',
      lightLine: '#FFFFFF',
      fontActive: '#757575',
      arrow: '#FAFAFA',
    },
    cardsSelection: {
      cardModuleHover: '#FFFFFF',
      bgNavigationTop: '#FFFFFF',
      cardShadowsHover: '#0050DC',
    },
    moduleIcons: {
      iconControl: '#2CA58D',
      iconEquipamentos: '#FF8200',
      iconNotification: '#5000BE',
    },
    buttons: {
      primaryDefault: '#0050DC',
      btOutlineDefault: '#0050DC',
      btnSecundaryDefault: '#0A2A61',
      btnSquareSecundaryHover: '#F5F5F5',
    },
    graphs: {
      lightHover: '#0050DC',
      lineLight: '#0050DC',
      font: '#757575',
      barDarkHover: '#0A2A61',
      lines: '#5000BE',
      linesTwo: '#0BC549',
    },
    footer: {
      font: '#BDBDBD',
      background: '#FFFFFF',
      divider: '#E0E0E0',
    },
    buttonConfig: {
      btnConfigOpen: '#0A2A61',
      btnConfigDefaultIcon: '#757575',
    },
    default: {
      blackWhite: '#000000',
      whiteBlack: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.4,
    },
    h2: {
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.4,
    },
    h3: {
      fontWeight: 700,
      fontSize: '1.625rem',
      lineHeight: 1.4,
    },
    h4: {
      fontWeight: 700,
      fontSize: '1.25rem',
      lineHeight: 1.4,
    },
    h5: {
      fontWeight: 400,
      fontSize: '1.125rem',
      lineHeight: 1.3,
    },
    h6: {
      fontWeight: 400,
      fontSize: '1rem',
      lineHeight: 1.3,
    },
  },
  components: {},
} as unknown as Theme;

import { COLORS, COLORS_DEPRECATED } from '@/styles/colors';

import { DesignSystemPrimitiveColors } from '../styles/primitiveTokens';
import { DesignSystemPrimitiveColorsDeprecated } from '../styles/primitiveTokensDeprecated';
import { handleSemanticColorsTokens } from '../styles/semanticColorsTokens';
import { handleSemanticColorsTokensDeprecated } from '../styles/semanticColorsTokensDeprecated';

// Current
export type RedColors = typeof COLORS.red;
export type YellowColors = typeof COLORS.yellow;
export type OrangeColors = typeof COLORS.orange;
export type GreenColors = typeof COLORS.green;
export type EmeraldColors = typeof COLORS.emerald;

// Deprecated
export type CommonColorsDeprecated = typeof COLORS_DEPRECATED.common;
export type PrimaryColors = typeof COLORS_DEPRECATED.primary;
export type GreyColors = typeof COLORS_DEPRECATED.grey;
export type SuccessColors = typeof COLORS_DEPRECATED.success;
export type WarningColors = typeof COLORS_DEPRECATED.warning;
export type PurpleColors = typeof COLORS_DEPRECATED.purple;
export type ErrorColors = typeof COLORS_DEPRECATED.error;
export type ExtraNeutralColors = typeof COLORS_DEPRECATED.extraNeutral;

export type PrimitiveColors = typeof DesignSystemPrimitiveColors;
export type SemanticColors = ReturnType<typeof handleSemanticColorsTokens>;

export type PrimitiveColorsDeprecated =
  typeof DesignSystemPrimitiveColorsDeprecated;
export type SemanticColorsDeprecated = ReturnType<
  typeof handleSemanticColorsTokensDeprecated
>;

// declare module '@mui/material/styles' {
//   interface PaletteColor {
//     50?: string;
//     100?: string;
//     200?: string;
//     300?: string;
//     400?: string;
//     500?: string;
//     600?: string;
//     700?: string;
//     800?: string;
//     900?: string;
//   }

//   interface SimplePaletteColorOptions {
//     50?: string;
//     100?: string;
//     200?: string;
//     300?: string;
//     400?: string;
//     500?: string;
//     600?: string;
//     700?: string;
//     800?: string;
//     900?: string;
//   }

//   interface Palette {
//     purple: PurpleColors;
//     red?: RedColors;
//     yellow?: YellowColors;
//     orange?: OrangeColors;
//     green?: GreenColors;
//     emerald?: EmeraldColors;
//     extraNeutral?: ExtraNeutralColors;
//     menu: {
//       bgButton: string;
//       buttonHover: string;
//       buttonOptionOpenSelected: string;
//       optionHover: string;
//     };
//     initial: {
//       bgScreem: string;
//       title01Top: string;
//       breadcrumbActive: string;
//       breadcrumbDesabled: string;
//       title02Mid: string;
//       bgModalCard: string;
//       subtitleMid: string;
//     };
//     modal: {
//       font: string;
//       line: string;
//       background: string;
//     };
//     titles: {
//       title01: string;
//       title02: string;
//     };
//     topBar: {
//       title: string;
//       divider: string;
//       bg: string;
//       textIconsButtons: string;
//       textSecundary: string;
//       textTerciary: string;
//       iconsMenuProfile: string;
//       bgOptionsTopbar: string;
//     };
//     card: {
//       background: string;
//       font: string;
//       detailDrop: string;
//       lineDrop: string;
//     };
//     inputs: {
//       digitStroke: string;
//       defaultStroke: string;
//     };
//     dropdowns: {
//       bg: string;
//       lineHover: string;
//     };
//     table: {
//       title: string;
//       titleDivider: string;
//       bgTable: string;
//       dividerTable: string;
//       lightLine: string;
//       darkLine: string;
//       fontActive: string;
//       arrow: string;
//     };
//     graphs: {
//       font: string;
//       lightHover: string;
//       lineLight: string;
//       barDarkHover: string;
//       lines: string;
//       linesTwo: string;
//     };
//     footer: {
//       font: string;
//       background: string;
//       divider: string;
//     };
//     cardsSelection: {
//       cardModuleHover: string;
//       bgNavigationTop: string;
//       cardShadowsHover: string;
//     };
//     moduleIcons: {
//       iconControl: string;
//       iconEquipamentos: string;
//       iconNotification: string;
//     };
//     buttons: {
//       primaryDefault: string;
//       btOutlineDefault: string;
//       btnSecundaryDefault: string;
//       btnSquareSecundaryHover: string;
//       btSamples: string;
//       btSamplesArea: string;
//     };
//     buttonConfig: {
//       btnConfigOpen: string;
//       btnConfigDefaultIcon: string;
//       btConfigDefault: string;
//     };
//     tags: {
//       obsolete: string;
//       obsoleteLabel: string;
//     };
//     default: {
//       blackWhite: string;
//       whiteBlack: string;
//     };
//   }

//   interface PaletteOptions {
//     purple: PurpleColors;
//     red?: RedColors;
//     yellow?: YellowColors;
//     orange?: OrangeColors;
//     green?: GreenColors;
//     emerald?: EmeraldColors;
//     extraNeutral?: ExtraNeutralColors;
//     menu: {
//       bgButton: string;
//       buttonHover: string;
//       buttonOptionOpenSelected: string;
//       optionHover: string;
//     };
//     initial: {
//       bgScreem: string;
//       title01Top: string;
//       breadcrumbActive: string;
//       breadcrumbDesabled: string;
//       title02Mid: string;
//       bgModalCard: string;
//       subtitleMid: string;
//     };
//     modal: {
//       font: string;
//       line: string;
//       background: string;
//     };
//     titles: {
//       title01: string;
//       title02: string;
//     };
//     topBar: {
//       title: string;
//       divider: string;
//       bg: string;
//       textIconsButtons: string;
//       textSecundary: string;
//       textTerciary: string;
//       iconsMenuProfile: string;
//       bgOptionsTopbar: string;
//     };
//     card: {
//       background: string;
//       font: string;
//       detailDrop: string;
//       lineDrop: string;
//     };
//     inputs: {
//       digitStroke: string;
//       defaultStroke: string;
//     };
//     dropdowns: {
//       bg: string;
//       lineHover: string;
//     };
//     table: {
//       title: string;
//       titleDivider: string;
//       bgTable: string;
//       dividerTable: string;
//       lightLine: string;
//       darkLine: string;
//       fontActive: string;
//       arrow: string;
//     };
//     graphs: {
//       font: string;
//       lightHover: string;
//       lineLight: string;
//       barDarkHover: string;
//       lines: string;
//       linesTwo: string;
//     };
//     footer: {
//       font: string;
//       background: string;
//       divider: string;
//     };
//     cardsSelection: {
//       cardModuleHover: string;
//       bgNavigationTop: string;
//       cardShadowsHover: string;
//     };
//     moduleIcons: {
//       iconControl: string;
//       iconEquipamentos: string;
//       iconNotification: string;
//     };
//     buttons: {
//       primaryDefault: string;
//       btOutlineDefault: string;
//       btnSecundaryDefault: string;
//       btnSquareSecundaryHover: string;
//       btSamples: string;
//       btSamplesArea: string;
//     };
//     buttonConfig: {
//       btnConfigOpen: string;
//       btnConfigDefaultIcon: string;
//       btConfigDefault: string;
//     };
//     tags: {
//       obsolete: string;
//       obsoleteLabel: string;
//     };
//     default: {
//       blackWhite: string;
//       whiteBlack: string;
//     };
//   }

//   interface Theme {
//     primitive: PrimitiveColors;
//     semantic: SemanticColors;
//     base: PrimitiveColorsDeprecated;
//     colors: SemanticColorsDeprecated;
//   }

//   interface ThemeOptions {
//     primitive: PrimitiveColors;
//     semantic: SemanticColors;
//     base?: PrimitiveColorsDeprecated;
//     colors?: SemanticColorsDeprecated;
//   }
// }

declare module '@mui/material/styles/createPalette' {
  interface Palette {
    extraNeutral: {
      '01': string;
      '02': string;
      '03': string;
    };
    menu: {
      bgButton: string;
      buttonHover: string;
      buttonOptionOpenSelected: string;
      optionHover: string;
    };
    initial: {
      bgScreem: string;
      title01Top: string;
      breadcrumbActive: string;
      breadcrumbDesabled: string;
      title02Mid: string;
      bgModalCard: string;
      subtitleMid: string;
    };
    modal: {
      font: string;
      line: string;
      background: string;
      backgroundList: string;
    };
    titles: {
      title01: string;
      title02: string;
    };
    topBar: {
      title: string;
      divider: string;
      bg: string;
      textIconsButtons: string;
      textSecundary: string;
      textTerciary: string;
      iconsMenuProfile: string;
      bgOptionsTopbar: string;
    };
    card: {
      background: string;
      font: string;
      detailDrop: string;
      lineDrop: string;
      lineAnexo: string;
      iconDrop: string;
      fillBase: string;
      statusPositive: string;
      statusWarning: string;
      statusError: string;
    };
    inputs: {
      digitStroke: string;
      defaultStroke: string;
    };
    dropdowns: {
      bg: string;
      lineHover: string;
    };
    table: {
      title: string;
      titleDivider: string;
      bgTable: string;
      dividerTable: string;
      lightLine: string;
      darkLine: string;
      fontActive: string;
      arrow: string;
      classificationChipWaste:string;
      classificationChipNAV: string;
      classificationChipAV: string;
    };
    graphs: {
      font: string;
      lightHover: string;
      lineLight: string;
      barDarkHover: string;
      lines: string;
      linesTwo: string;
    };
    footer: {
      font: string;
      background: string;
      divider: string;
    };
    cardsSelection: {
      cardModuleHover: string;
      bgNavigationTop: string;
      cardShadowsHover: string;
    };
    moduleIcons: {
      iconControl: string;
      iconEquipamentos: string;
      iconNotification: string;
    };
    buttons: {
      primaryDefault: string;
      btOutlineDefault: string;
      btnSecundaryDefault: string;
      btnSquareSecundaryHover: string;
      btSamples: string;
      btSamplesArea: string;
      btSwitchFill: string;
      btSwitchIcon: string;
    };
    buttonConfig: {
      btnConfigOpen: string;
      btnConfigDefaultIcon: string;
      btConfigDefault: string;
    };
    tags: {
      obsolete: string;
      obsoleteLabel: string;
    };
    fill?: {
      background: string;
    };
    default: {
      blackWhite: string;
      whiteBlack: string;
    };
  }

  interface PaletteOptions {
    purple: PurpleColors;
    extraNeutral?: {
      '01'?: string;
      '02'?: string;
      '03'?: string;
    };
    menu: {
      bgButton: string;
      buttonHover: string;
      buttonOptionOpenSelected: string;
      optionHover: string;
    };
    initial: {
      bgScreem: string;
      title01Top: string;
      breadcrumbActive: string;
      breadcrumbDesabled: string;
      title02Mid: string;
      bgModalCard: string;
      subtitleMid: string;
    };
    modal?: {
      font: string;
      line: string;
      background: string;
      backgroundList: string;
    };
    titles: {
      title01: string;
      title02: string;
    };
    topBar?: {
      title: string;
      divider: string;
      bg: string;
      textIconsButtons: string;
      textSecundary: string;
      textTerciary: string;
      iconsMenuProfile: string;
      bgOptionsTopbar: string;
    };
    card: {
      background: string;
      font: string;
      detailDrop: string;
      lineDrop: string;
      lineAnexo: string;
      iconDrop: string;
      fillBase: string;
      statusPositive: string;
      statusWarning: string;
      statusError: string;
    };
    inputs?: {
      digitStroke: string;
      defaultStroke: string;
    };
    dropdowns: {
      bg: string;
      lineHover: string;
    };
    table?: {
      title: string;
      titleDivider: string;
      bgTable: string;
      dividerTable: string;
      lightLine: string;
      darkLine: string;
      fontActive: string;
      arrow: string;
      classificationChipWaste:string;
      classificationChipNAV: string;
      classificationChipAV: string;
    };
    cardsSelection: {
      cardModuleHover: string;
      bgNavigationTop: string;
      cardShadowsHover: string;
    };
    moduleIcons: {
      iconControl: string;
      iconEquipamentos: string;
      iconNotification: string;
    };
    buttons: {
      primaryDefault: string;
      btOutlineDefault: string;
      btnSecundaryDefault: string;
      btnSquareSecundaryHover: string;
      btSamples: string;
      btSamplesArea: string;
      btSwitchFill: string;
      btSwitchIcon: string;
    };
    graphs: {
      lightHover: string;
      lineLight: string;
      font: string;
      barDarkHover: string;
      lines: string;
      linesTwo: string;
    };
    footer: {
      font: string;
      background: string;
      divider: string;
    };
    buttonConfig: {
      btnConfigOpen: string;
      btnConfigDefaultIcon: string;
      btConfigDefault: string;
    };
    tags: {
      obsolete: string;
      obsoleteLabel: string;
    };
    fill?: {
      background: string;
    };
    default: {
      blackWhite: string;
      whiteBlack: string;
    };
  }
}

declare module '@mui/material/styles' {
  type PaletteColors = Omit<MuiTheme, 'palette'>;

  interface Theme extends Omit<MuiTheme, 'palette'>, PaletteOptions {
    primitive: PrimitiveColors;
    semantic: SemanticColors;
    base: PrimitiveColorsDeprecated;
    colors: SemanticColorsDeprecated;
    palette: {
      mode: PaletteMode;
      common: CommonColors;
      primary: PrimaryColors;
      grey: GreyColors;
      success: SuccessColors;
      warning: WarningColors;
      purple: PurpleColors;
      error: ErrorColors;
      extraNeutral: ExtraNeutralColors;
      menu: {
        bgButton: string;
        buttonHover: string;
        buttonOptionOpenSelected: string;
        optionHover: string;
      };
      initial: {
        bgScreem: string;
        title01Top: string;
        breadcrumbActive: string;
        breadcrumbDesabled: string;
        title02Mid: string;
        bgModalCard: string;
        subtitleMid: string;
      };
      modal?: {
        font: string;
        line: string;
        background: string;
        backgroundList: string;
      };
      titles: {
        title01: string;
        title02: string;
      };
      topBar?: {
        title: string;
        divider: string;
        bg: string;
        textIconsButtons: string;
        textSecundary: string;
        textTerciary: string;
        iconsMenuProfile: string;
        bgOptionsTopbar: string;
      };
      card: {
        background: string;
        font: string;
        detailDrop: string;
        lineDrop: string;
        lineAnexo: string;
        iconDrop: string;
        fillBase: string;
        statusPositive: string;
        statusWarning: string;
        statusError: string;
      };
      inputs?: {
        digitStroke: string;
        defaultStroke: string;
      };
      dropdowns: {
        bg: string;
        lineHover: string;
      };
      table?: {
        title: string;
        titleDivider: string;
        bgTable: string;
        dividerTable: string;
        lightLine: string;
        darkLine: string;
        fontActive: string;
        arrow: string;
        classificationChipWaste:string;
        classificationChipNAV: string;
        classificationChipAV: string;

      };
      cardsSelection: {
        cardModuleHover: string;
        bgNavigationTop: string;
        cardShadowsHover: string;
      };
      moduleIcons: {
        iconControl: string;
        iconEquipamentos: string;
        iconNotification: string;
      };
      buttons: {
        primaryDefault: string;
        btOutlineDefault: string;
        btnSecundaryDefault: string;
        btnSquareSecundaryHover: string;
        btSamples: string;
        btSamplesArea: string;
        btSwitchFill: string;
        btSwitchIcon: string;
      };
      graphs: {
        lightHover: string;
        lineLight: string;
        font: string;
        barDarkHover: string;
        lines: string;
        linesTwo: string;
        chunkAv:string;
        chunkNav:string
        chunkWaste: string,
        fallback: string
      };
      footer: {
        font: string;
        background: string;
        divider: string;
      };
      buttonConfig: {
        btnConfigOpen: string;
        btnConfigDefaultIcon: string;
        btConfigDefault: string;
      };
      tags: {
        obsolete: string;
        obsoleteLabel: string;
        borderScheduling: string;
        textScheduling: string
      };
      fill?: {
        background: string;
      },
      default: {
        blackWhite: string;
        whiteBlack: string;
      };
    } & PaletteColors;
  }

  interface ThemeOptions extends MuiThemeOptions {
    palette: MuiThemeOptions['palette'];
    primitive: PrimitiveColors;
    semantic: SemanticColors;
    base: PrimitiveColorsDeprecated;
    colors: SemanticColorsDeprecated;
  }
}

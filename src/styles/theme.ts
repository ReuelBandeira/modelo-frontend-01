import { createTheme, ThemeOptions } from '@mui/material';
import { common } from '@mui/material/colors';
import { COLORS, COLORS_DEPRECATED } from './colors';

import { DesignSystemPrimitiveColors } from './primitiveTokens';
import { DesignSystemPrimitiveColorsDeprecated } from './primitiveTokensDeprecated';
import { handleSemanticColorsTokens } from './semanticColorsTokens';
import { handleSemanticColorsTokensDeprecated } from './semanticColorsTokensDeprecated';

export const createThemeMode = (mode: 'light' | 'dark') => {
  const dsColors = handleSemanticColorsTokensDeprecated(mode === 'dark');
  const semanticColors = handleSemanticColorsTokens(mode === 'dark');
  return createTheme({
    palette: {
      mode,
      background: {
        default: mode === 'dark' ? '#0A0A0A' : '#f6f6f6',
      },
      common: COLORS_DEPRECATED.common,
      primary: COLORS_DEPRECATED.primary,
      grey: COLORS_DEPRECATED.grey,
      success: COLORS_DEPRECATED.success,
      warning: COLORS_DEPRECATED.warning,
      purple: COLORS_DEPRECATED.purple,
      error: COLORS_DEPRECATED.error,
      extraNeutral: COLORS_DEPRECATED.extraNeutral,
      emerald: COLORS.emerald,
      menu: {
        buttonHover:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['03']
            : COLORS_DEPRECATED.primary['600'],
        bgButton:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey['900']
            : COLORS_DEPRECATED.primary['500'],
        buttonOptionOpenSelected:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['01']
            : COLORS_DEPRECATED.primary[700],
        optionHover:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey[900]
            : COLORS_DEPRECATED.primary[900],
      },
      initial: {
        bgScreem:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['03']
            : COLORS_DEPRECATED.grey['50'],
        title01Top:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey[500],
        breadcrumbDesabled:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey['300']
            : COLORS_DEPRECATED.grey['600'],
        breadcrumbActive:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary['300']
            : COLORS_DEPRECATED.primary['500'],
        title02Mid:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.primary['500'],
        bgModalCard:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['03']
            : COLORS_DEPRECATED.grey[50],
        subtitleMid:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey['900'],
      },
      modal: {
        font:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey['500'],
        line:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey['300'],
        background:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['02']
            : COLORS_DEPRECATED.grey['50'],
        backgroundList:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['03']
            : COLORS_DEPRECATED.grey['50'],
      },
      titles: {
        title01:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey['500'],
        title02:
          mode === 'dark'
            ? COLORS_DEPRECATED.error[100]
            : COLORS_DEPRECATED.success[100],
      },
      topBar: {
        title:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.primary[500],
        divider:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey[800]
            : COLORS_DEPRECATED.primary[500],
        bg:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['02']
            : COLORS_DEPRECATED.common.white,
        textIconsButtons:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey[500],
        textSecundary:
          mode === 'dark' ? common.white : COLORS_DEPRECATED.grey[900],
        textTerciary:
          mode === 'dark' ? common.white : COLORS_DEPRECATED.grey[900],
        iconsMenuProfile:
          mode === 'dark' ? common.white : COLORS_DEPRECATED.grey[300],
        bgOptionsTopbar:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['02']
            : COLORS_DEPRECATED.common.white,
      },
      card: {
        background:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey['900']
            : COLORS_DEPRECATED.common.white,
        font:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey['500'],
        detailDrop:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['03']
            : COLORS_DEPRECATED.primary[500],
        lineDrop:
          mode === 'dark' ? COLORS_DEPRECATED.extraNeutral['01'] : COLORS_DEPRECATED.grey['50'],
        lineAnexo:
          mode === 'dark' ? COLORS_DEPRECATED.grey['600'] : COLORS_DEPRECATED.grey['100'],
        iconDrop:
          mode === 'dark' ? COLORS_DEPRECATED.grey['50'] : COLORS_DEPRECATED.grey['500'],
        fillBase:
          mode === 'dark' ? COLORS_DEPRECATED.extraNeutral['03'] : COLORS_DEPRECATED.common.white,
        statusPositive:
          mode === 'dark' ? COLORS_DEPRECATED.success[400] : COLORS_DEPRECATED.success[900],
        statusWarning:
          mode === 'dark' ? COLORS_DEPRECATED.warning[500] : COLORS_DEPRECATED.warning[900],
        statusError:
          mode === 'dark' ? COLORS_DEPRECATED.error[500] : COLORS_DEPRECATED.error[900],
      },
      inputs: {
        digitStroke:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary[300]
            : COLORS_DEPRECATED.primary[500],
        defaultStroke:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey['300']
            : COLORS_DEPRECATED.grey['300'],
      },
      dropdowns: {
        bg:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary[600]
            : COLORS_DEPRECATED.primary[700],
        lineHover:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary[700]
            : COLORS_DEPRECATED.primary[800],
      },
      table: {
        title:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['01']
            : COLORS_DEPRECATED.primary['500'],
        titleDivider:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['03']
            : COLORS_DEPRECATED.primary['700'],
        bgTable:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey['900']
            : COLORS_DEPRECATED.common.white,
        dividerTable:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey['500']
            : COLORS_DEPRECATED.grey['200'],
        darkLine:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['03']
            : COLORS_DEPRECATED.grey['100'],
        lightLine:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey['900']
            : COLORS_DEPRECATED.common.white,
        fontActive:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey['600'],
        arrow:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['03']
            : COLORS_DEPRECATED.grey[50],
        classificationChipWaste: mode === 'dark' ? COLORS_DEPRECATED.error['100'] : COLORS_DEPRECATED.error['400'],
        classificationChipAV: mode === 'dark' ? COLORS_DEPRECATED.success['400'] : COLORS_DEPRECATED.success['900'],
        classificationChipNAV: COLORS_DEPRECATED.warning['500']
      },
      cardsSelection: {
        cardModuleHover:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey[900]
            : COLORS_DEPRECATED.common.white,
        bgNavigationTop:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['02']
            : COLORS_DEPRECATED.common.white,
        cardShadowsHover:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.primary[500],
      },
      moduleIcons: {
        iconControl: mode === 'dark' ? '#23F3CA' : '#2CA58D',
        iconEquipamentos: mode === 'dark' ? '#FF8200' : '#FF8200',
        iconNotification: mode === 'dark' ? '#9779F5' : '#5000BE',
      },
      buttons: {
        primaryDefault:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary['500']
            : COLORS_DEPRECATED.primary['500'],
        btOutlineDefault:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.primary['500'],
        btnSecundaryDefault:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary[700]
            : COLORS_DEPRECATED.primary[700],
        btnSquareSecundaryHover:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey[500]
            : COLORS_DEPRECATED.grey[100],
        btSamples: mode === 'dark' ? '#ffffffe0' : '#6b6b6b',
        btSamplesArea:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey[800]
            : COLORS_DEPRECATED.grey[50],
        btSwitchFill: mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['02']
            : COLORS_DEPRECATED.grey[100],
        btSwitchIcon: mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['03']
            : COLORS_DEPRECATED.primary[500],
      },
      graphs: {
        lightHover:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary['400']
            : COLORS_DEPRECATED.primary['400'],
        lineLight:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary['400']
            : COLORS_DEPRECATED.primary['600'],
        font:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey['500'],
        barDarkHover:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary['400']
            : COLORS_DEPRECATED.primary['700'],
        lines: mode === 'dark' ? '#D8CCFF' : '#5000BE',
        linesTwo: mode === 'dark' ? '#D9F9B3' : '#0BC549',
        chunkAv: mode === 'dark' ? COLORS_DEPRECATED.success['400'] : COLORS_DEPRECATED.success['900'],
        chunkNav: COLORS_DEPRECATED.warning['400'],
        chunkWaste: COLORS_DEPRECATED.error['500'],
        fallback: COLORS_DEPRECATED.purple.fallback
      },
      footer: {
        font:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey[300]
            : COLORS_DEPRECATED.grey[400],
        background:
          mode === 'dark'
            ? COLORS_DEPRECATED.extraNeutral['02']
            : COLORS_DEPRECATED.common.white,
        divider:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey[800]
            : COLORS_DEPRECATED.grey[100],
      },
      buttonConfig: {
        btnConfigOpen:
          mode === 'dark'
            ? COLORS_DEPRECATED.primary['400']
            : COLORS_DEPRECATED.primary['700'],
        btnConfigDefaultIcon:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.grey[500],
        btConfigDefault:
          mode === 'dark'
            ? COLORS_DEPRECATED.grey[800]
            : COLORS_DEPRECATED.common.white,
      },
      tags: {
        obsolete: mode === 'dark' ? '#FFFFFF' : COLORS_DEPRECATED.grey['900'],
        obsoleteLabel: mode === 'dark' ? '#0A0A0A' : '#FFFFFF',
        borderScheduling: mode === 'dark' ? COLORS.neutral['800']  : COLORS_DEPRECATED.grey['100'],
        textScheduling: mode === 'dark' ? COLORS.common.white : COLORS_DEPRECATED.primary['500']
      },
      fill: {
        background: mode === 'dark' ? COLORS.common.black  : COLORS_DEPRECATED.grey[50],
      },
      default: {
        blackWhite:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.white
            : COLORS_DEPRECATED.common.black,
        whiteBlack:
          mode === 'dark'
            ? COLORS_DEPRECATED.common.black
            : COLORS_DEPRECATED.common.white,
      },
    },
    primitive: DesignSystemPrimitiveColors,
    semantic: semanticColors,
    base: DesignSystemPrimitiveColorsDeprecated,
    colors: dsColors,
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
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            fontWeight: 700,
            fontSize: '0.875rem',
            letterSpacing: '0.01em',
            lineHeight: 1.3,
            boxShadow: 'none',
            textTransform: 'initial',
          },
          startIcon: {
            marginRight: '4px',
          },
          containedPrimary: {
            backgroundColor: '#0050DC',
            color: '#FFFFFF',
            '&:hover': {
              backgroundColor: '#1B4DA4',
            },
            '&:focus': {
              backgroundColor: '#0050DC',
              outline: '1px solid #4691FF',
              outlineOffset: '1px',
            },
            '&:disabled': {
              backgroundColor: '#E7E7E7',
              color: '#B0B0B0',
            },
            '&.Mui-selected': {
              backgroundColor: '#0A2A61',
              outline: '1px solid #4691FF',
              outlineOffset: '1px',
            },
          },
          outlinedPrimary: {
            color:
              mode === 'dark'
                ? COLORS_DEPRECATED.common.white
                : COLORS_DEPRECATED.primary['500'],
            borderColor:
              mode === 'dark'
                ? COLORS_DEPRECATED.common.white
                : COLORS_DEPRECATED.primary['500'],
            '&:hover': {
              color: '#1B4DA4',
              borderColor: '#1B4DA4',
            },
            '&:focus': {
              borderColor: '#75B0FF',
            },
            '&:disabled': {
              color: '#B0B0B0',
              borderColor: '#B0B0B0',
            },
            '&.Mui-selected': {
              backgroundColor: '#0050db1a',
              borderColor: '#4691FF',
            },
          },
        },
      },
      MuiSelect: {
        defaultProps: {
          MenuProps: {
            PaperProps: {
              sx: {
                marginTop: '.5rem',
                boxShadow: '0px 2px 8px 0px #0000001F',
                backgroundColor:
                  mode === 'dark'
                    ? COLORS_DEPRECATED.primary[600]
                    : COLORS_DEPRECATED.primary[700],
                color: '#ffffff',
                '& .MuiMenuItem-root': {
                  fontFamily: "'Inter', serif",
                  fontWeight: 400,
                  fontSize: '1rem',
                  lineHeight: '1.3rem',
                  '&:hover': {
                    backgroundColor:
                      mode === 'dark'
                        ? COLORS_DEPRECATED.primary[700]
                        : COLORS_DEPRECATED.primary[800],
                  },
                },
              },
            },
          },
          // slotProps: {
          //   paper: {
          //     sx: {
          //       marginTop: '.5rem',
          //       boxShadow: '0px 2px 8px 0px #0000001F',
          //     },
          //   },
          // }
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            color: '#454545',
            fontSize: '1rem',
            backgroundColor: '#ffff',
            boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
          },
          arrow: {
            color: '#ffffff',
          },
        },
      },
      MuiAutocomplete: {
        defaultProps: {
          slotProps: {
            paper: {
              sx: {
                backgroundColor:
                  mode === 'dark'
                    ? COLORS_DEPRECATED.primary[600]
                    : COLORS_DEPRECATED.primary[700],
                color: '#ffffff',
                marginTop: '.5rem',
                boxShadow: '0px 2px 8px 0px #0000001F',
                '& .MuiAutocomplete-noOptions': {
                  color: '#ffffff !important',
                },
              },
            },
            listbox: {
              sx: {
                backgroundColor:
                  mode === 'dark'
                    ? COLORS_DEPRECATED.primary[600]
                    : COLORS_DEPRECATED.primary[700],
                color: '#ffffff',
                '& .MuiMenuItem-root': {
                  fontFamily: "'Inter', serif",
                  fontWeight: 400,
                  fontSize: '1rem',
                  lineHeight: '1.3rem',
                  '&:hover': {
                    backgroundColor:
                      mode === 'dark'
                        ? COLORS_DEPRECATED.primary[700]
                        : COLORS_DEPRECATED.primary[800],
                  },
                },
              },
            },
          },
        },
      },
      MuiFormControl: {
        styleOverrides: {
          root: {
            '& p.Mui-error': {
              fontSize: '0.75rem',
              fontWeight: 700,
              lineHeight: '130%',
              marginLeft: '1rem',
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            '&.Mui-disabled.Mui-error .MuiOutlinedInput-notchedOutline': {
              borderColor: '#C1141E',
            },
          },
        },
      },
      MuiStack: {
        styleOverrides: {
          root: {
            '& p.MuiFormHelperText-root.Mui-error': {
              fontSize: '0.75rem',
              fontWeight: 700,
              lineHeight: '130%',
              marginLeft: '1rem !important',
            },
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            '&.MuiDivider-vertical': {
              backgroundColor: COLORS_DEPRECATED.primary[500],
              height: '2.5rem',
              opacity: 0.2,
            },
          },
        },
      },
    },
  } as ThemeOptions);
};

import { InfoIcon } from 'lucide-react';
import GoldenZoneIcon from "@/assets/icons/zoneGolden";
import StrikeZoneIcon from "@/assets/icons/zoneStrike";
import { Box, IconButton} from "@mui/material";
import { CronoTooltip } from '@/components/UI/Tooltip';
import CheckIconZone from '@/assets/icons/menu/check';
import { useTheme } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { TypographyH4 } from '../../styles';
import { useEffect, useRef, useState } from 'react';


interface IMaskType  {
  maskType:string,
  onChangeMaskType: (value:string) => void
}


export default function CardZone ({ maskType, onChangeMaskType }: IMaskType)  {
     const theme = useTheme()
     const {t} = useTranslation()
     const [isInfoHorizontal, setIsInfoHorizontal] = useState<boolean>(false)
     const [isInfoVertical, setIsInfoVertical] = useState<boolean>(false)
     
     const horizontalInfoRef = useRef<HTMLDivElement>(null)
     const verticalInfoRef = useRef<HTMLDivElement>(null)

      const handleZoneSelected = (zone:string) => {
          if (zone === "golden") {
            onChangeMaskType("1");
          } else if (zone === "strike") {
            onChangeMaskType("2")
          }        
      }

      const isGolden = maskType === "1";
      const isStrike = maskType === "2";

      const borderColorGolden = isGolden ? theme.palette.primary["500"] : theme.palette.grey["100"];
      const borderColorStrike = isStrike ? theme.palette.primary["500"] : theme.palette.grey["100"];

      const backgroundColorGolden = isGolden ? theme.palette.primary["100"] : theme.palette.card.background;
      const backgroundColorStrike = isStrike ? theme.palette.primary["100"] : theme.palette.card.background;

      const defaulFill = "#5D5D5D";
      const selectFill =  "#FFF";
      const infocolorSelected = "#0A2A61";

    
      useEffect(() => {
          const handleClickOutsideHorizontal = (event:any) => {

            if (horizontalInfoRef.current && !horizontalInfoRef.current.contains(event.target)) {  
                setIsInfoHorizontal(false)
            }

          }

           const handleClickOutsideVertical = (event:any) => {

            if (verticalInfoRef.current && !verticalInfoRef.current.contains(event.target)) {  
                setIsInfoVertical(false)
            }

          }

           document.addEventListener("mousedown", handleClickOutsideHorizontal);
           document.addEventListener("mousedown", handleClickOutsideVertical);
            return () => {
              document.removeEventListener("mousedown", handleClickOutsideHorizontal);
              document.removeEventListener("mousedown", handleClickOutsideVertical);
            }

      }, [])


  
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'left',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 2,
          width: '100%',
          minWidth: 0,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1, minWidth: 0 }}>
          <Box sx={{ position: 'relative', flex: 1, minWidth: 0 }}>
            <Box
              onClick={() => handleZoneSelected('golden')}
              key="goldenZone"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'start',
                backgroundColor: `${backgroundColorGolden}`,
                width: '100%',
                height: '4.5rem',
                p: 3,
                borderRadius: 2,
                border: `1px solid ${borderColorGolden}`,
                marginTop: 1,
                cursor: 'pointer',
                transition: 'border-color 0.2s ease-in-out',
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '30px',
                  height: '30px',
                  p: 3,
                  borderRadius: 8,
                  border: '1px solid #f0f0f0',
                  marginTop: 1,
                  marginInline: 1,
                }}
              >
                <GoldenZoneIcon sx={{ width: 30 }} />
              </Box>

              <TypographyH4 style={{ marginBottom: 0 }}>Horizontal</TypographyH4>
            </Box>

            {isGolden ? (
              <Box sx={{ position: 'absolute', right: -12, top: 4, zIndex: 2 }}>
                <CheckIconZone />
              </Box>
            ) : null}
          </Box>

          <CronoTooltip
            direction="bottom"
            text={t('avnav.videoUpload.cardZone.golden')}
            formIsValid={false}
          >
            <Box
              ref={horizontalInfoRef}
              sx={{
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px',
                transition: 'background-color 0.2s ease-in-out',
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: '#e7e7e7',
                },
              }}
            >
              <IconButton
                sx={{
                  p: 0.5,
                }}
              >
                <InfoIcon
                  fontSize="small"
                  fill={isInfoHorizontal ? selectFill : defaulFill}
                  color={isInfoHorizontal ? infocolorSelected : selectFill}
                  onClick={() => setIsInfoHorizontal(!isInfoHorizontal)}
                />
              </IconButton>
            </Box>
          </CronoTooltip>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1, minWidth: 0 }}>
          <Box sx={{ position: 'relative', flex: 1, minWidth: 0 }}>
            <Box
              key="strikeZone"
              onClick={() => handleZoneSelected('strike')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'start',
                backgroundColor: `${backgroundColorStrike}`,
                width: '100%',
                height: '4.5rem',
                p: 3,
                borderRadius: 2,
                border: `1px solid ${borderColorStrike}`,
                marginTop: 1,
                cursor: 'pointer',
                transition: 'border-color 0.2s ease-in-out',
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '30px',
                  height: '30px',
                  p: 3,
                  borderRadius: 8,
                  border: '1px solid #f0f0f0',
                  marginTop: 1,
                  marginInline: 1,
                }}
              >
                <StrikeZoneIcon sx={{ width: 15 }} />
              </Box>
              <TypographyH4 style={{ marginBottom: 0 }}>Vertical</TypographyH4>
            </Box>

            {isStrike ? (
              <Box sx={{ position: 'absolute', right: -12, top: 4, zIndex: 2 }}>
                <CheckIconZone />
              </Box>
            ) : null}
          </Box>

          <CronoTooltip
            formIsValid={false}
            text={t('avnav.videoUpload.cardZone.strike')}
            direction="bottom"
          >
            <Box
              ref={verticalInfoRef}
              sx={{
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px',
                transition: 'all 0.2s ease-in-out',
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: '#e7e7e7',
                },
              }}
            >
              <IconButton
                sx={{
                  p: 0.5,
                }}
              >
                <InfoIcon
                  fontSize="small"
                  fill={isInfoVertical ? selectFill : defaulFill}
                  color={isInfoVertical ? infocolorSelected : selectFill}
                  onClick={() => setIsInfoVertical(!isInfoVertical)}
                />
              </IconButton>
            </Box>
          </CronoTooltip>
        </Box>
      </Box>
    )



}



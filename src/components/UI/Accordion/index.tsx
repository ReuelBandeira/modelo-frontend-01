import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { Stack } from '@mui/material';
import {
  AccWorkInstrDetails,
  AccWorkInstrSummary,
  TitleWorkAcronym,
  TitleWorkName,
  WorkInstrContent,
} from './styles';
import { ReactNode } from 'react';

import { Accordion as Acc } from '@mui/material';

type AccordionProps = {
  codTitle: string;
  title: React.ReactNode;
  secondIcon?: ReactNode;
  thirdIcon?: ReactNode;
  children: ReactNode;
  shouldLazyRender?: boolean;
  expanded: boolean;
  onChange: (isExpanded: boolean) => void;
};

export function Accordion({
  codTitle,
  title,
  secondIcon,
  thirdIcon,
  children,
  shouldLazyRender,
  expanded,
  onChange,
}: AccordionProps) {
  // const [expanded, setExpanded] = useState(false);

  return (
    <Acc
      disableGutters
      key={codTitle}
      expanded={expanded}
      onChange={(_, isExpanded) => onChange(isExpanded)}
      sx={{
        border: 'none',
        boxShadow: 'none',
        '.MuiAccordionDetails-root': {
          padding: '0px !important',
        },
        '.css-1nnke-MuiButtonBase-root-MuiAccordionSummary-root': {
          borderRadius: '6px !important',
          padding: '0px !important',
        },
        '.Mui-expanded': {
          borderRadius: '0px 6px 0px 0px !important',
        },
      }}
    >
      <AccWorkInstrSummary expandIcon={<ExpandMoreIcon />}>
        <Stack
          direction="row"
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Stack
            direction="row"
            sx={{
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <TitleWorkAcronym>{codTitle}</TitleWorkAcronym>
            <TitleWorkName>{title}</TitleWorkName>
          </Stack>
          <div>
            {thirdIcon && thirdIcon} {secondIcon && secondIcon}
          </div>
        </Stack>
      </AccWorkInstrSummary>
      <AccWorkInstrDetails>
        <WorkInstrContent>{!shouldLazyRender || expanded ? children : null}</WorkInstrContent>
      </AccWorkInstrDetails>
    </Acc>
  );
}

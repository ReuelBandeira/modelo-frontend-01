import { AvNavStatusEnum, AvNavStatusRegistersEnum, CronoAnalysisStatusEnum, DefaulStatusEnum } from '@/enums/status';
import { ReactNode } from 'react';
import styled, { css, DefaultTheme } from 'styled-components';

type ModifierProps = {
  theme: DefaultTheme;
  $type?: string;
};

const tagCronoAnalysisModifiers = {
  [CronoAnalysisStatusEnum.CollectingData]: (_: ModifierProps) => css`
    background-color: #0050dc;
    color: #ffffff;
  `,
  [CronoAnalysisStatusEnum.InCollection]: (_: ModifierProps) => css`
    background-color: #2c007a;
    color: #ffffff;
  `,
  [CronoAnalysisStatusEnum.ApprovedOrWaitingForApproval]: (_: ModifierProps) => css`
    background-color: #0bc549;
    color: #1F1F1F;
  `,
  [CronoAnalysisStatusEnum.FailedOrApproved]: (_: ModifierProps) => css`
    background-color: #c21d27;
    color: #ffffff;
  `,
  [CronoAnalysisStatusEnum.WaitingForApprovalOrCancelled]: (_: ModifierProps) => css`
    background-color: #5D5D5D;
    color: #ffffff;
  `,
  [CronoAnalysisStatusEnum.IndelayOrFailed]: (_: ModifierProps) => css`
    background-color: #0A2A61;
    color: #ffffff;
  `,
  [CronoAnalysisStatusEnum.IndelayRequest]: (_: ModifierProps) => css`
    background-color: #fdb014;
    color: #1f1f1f;
  `,
  [CronoAnalysisStatusEnum.IndelayStudy]: (_: ModifierProps) => css`
    background-color: #fdb014;
    color: #1f1f1f;
  `,
  [CronoAnalysisStatusEnum.Obsolete]: ({ theme }: ModifierProps) => css`
    background-color: ${theme.palette.tags.obsolete};
    color: ${theme.palette.tags.obsoleteLabel};
  `,
};


const tagDefaultModifiers = {
  [DefaulStatusEnum.Disabled]: (_: ModifierProps) => css`
    background-color: #4F4F4F;
    color: #FFFFFF;
  `,
  [DefaulStatusEnum.Enabled]: (_: ModifierProps) => css`
    background-color: #0bc549;
    color: #1F1F1F;
  `,
};

const tagWorkInstructionModifiers = {
  [DefaulStatusEnum.Disabled]: ({ theme }: ModifierProps) => css`
    background-color: ${theme.palette.tags.obsolete};
    color: ${theme.palette.tags.obsoleteLabel};
  `,
  [DefaulStatusEnum.Enabled]: (_: ModifierProps) => css`
    background-color: #0bc549;
    color: #1F1F1F;
  `,
};

const tagAvNavModifiers = {
  [AvNavStatusEnum.Draft]: (_: ModifierProps) => css`
    background-color: #0050dc; 
    color: #ffffff;
  `,
  [AvNavStatusEnum.InProgress]: (_: ModifierProps) => css`
    background-color: #f5de5d; 
    color: #ffffff;
  `,
  [AvNavStatusEnum.Completed]: (_: ModifierProps) => css`
    background-color: #0bc549; 
    color: #1f1f1f;
  `,
  [AvNavStatusEnum.Canceled]: (_: ModifierProps) => css`
    background-color: #5d5d5d; 
    color: #ffffff;
  `,
  [AvNavStatusEnum.Obsolete]: ({ theme }: ModifierProps) => css`
    background-color: ${theme.palette.tags.obsolete}; 
    color: ${theme.palette.tags.obsoleteLabel};
  `,
};

const tagAvNavRegistersModifiers = {
  [AvNavStatusRegistersEnum.Pending]: (_: ModifierProps) => css`
    background-color: #d1d1d1;
    color: #1f1f1f;
  `,
  [AvNavStatusRegistersEnum.InDelay]: (_: ModifierProps) => css`
    background-color: #fdb014;
    color: #1f1f1f;
  `,
  [AvNavStatusRegistersEnum.Done]: (_: ModifierProps) => css`
    background-color: #0bc549;
    color: #1f1f1f;
  `,

   [AvNavStatusRegistersEnum.Obsolete]: (_: ModifierProps) => css`
    background-color: #1f1f1f;
    color: #ffffff;
  `,

   [AvNavStatusRegistersEnum.Canceled]: (_: ModifierProps) => css`
    background-color: #5d5d5d;
    color: #ffffff;
  `,

  
};

const FitContentStyles = css`
  padding-inline: 1.5rem;
  font-size: 0.875rem;
`;

const LargeStyles = css`
  width: 100%;
  max-width: 13rem;
  min-width: 13rem;
`;

const modifiers = {
  body: (size: 'fit-content' | 'large') => css`
    ${size === 'fit-content' ? FitContentStyles : LargeStyles}
  `,
};

type CustomTagBaseProps = {
  $mode: 'request' | 'collection' | 'default' | 'workInstruction' | 'avnav' | 'avnav-registers';
};

type StatusDefaultrops = CustomTagBaseProps & {
  $mode: 'default';
  $size?: 'fit-content' | 'large';
  $status?: DefaulStatusEnum.Enabled | DefaulStatusEnum.Disabled;
  $backgroundColor?: string;
  $textColor?: string;
};

type StatusWorkInstructiontrops = CustomTagBaseProps & {
  $mode: 'workInstruction';
  $size?: 'fit-content' | 'large';
  $status?: DefaulStatusEnum.Enabled | DefaulStatusEnum.Disabled;
};

type StatusTagProps = CustomTagBaseProps & {
  $mode: 'request' | 'collection';
  $status:
    | CronoAnalysisStatusEnum.CollectingData
    | CronoAnalysisStatusEnum.InCollection
    | CronoAnalysisStatusEnum.ApprovedOrWaitingForApproval
    | CronoAnalysisStatusEnum.FailedOrApproved
    | CronoAnalysisStatusEnum.WaitingForApprovalOrCancelled
    | CronoAnalysisStatusEnum.IndelayOrFailed
    | CronoAnalysisStatusEnum.IndelayRequest
    | CronoAnalysisStatusEnum.Obsolete;
};

type StatusAvNavProps = CustomTagBaseProps & {
  $mode: 'avnav';
  $size?: 'fit-content' | 'large';
  $status: AvNavStatusEnum; 
};

type StatusAvNavRegistersProps = CustomTagBaseProps & {
  $mode: 'avnav-registers';
  $size?: 'fit-content' | 'large';
  $status: AvNavStatusRegistersEnum;
};

type CustomTagProps = StatusDefaultrops | StatusTagProps | StatusWorkInstructiontrops | StatusAvNavProps  | StatusAvNavRegistersProps;

export const CustomTag = styled.div<CustomTagProps>`
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  text-align: center;

  display: flex;
  align-items: center;
  justify-content: center;

  height: 2rem;
  max-height: 32px;

  border-radius: 8px;
  margin-inline: auto;
  margin: 0 auto;
  /* PDF */
  word-wrap: break-word;
  white-space: pre-line;
  display: block;
  align-content: center;

  ${(props) => {
    if ('$size' in props) {
      return modifiers['body'](props.$size ?? 'large');
    }

    return modifiers['body']('large');
  }}
  ${(props) => {
    if (props.$mode === 'default' && '$status' in props) {
      if(props.$backgroundColor && props.$textColor){
        return css`
          background-color: ${props.$backgroundColor};
          color: ${props.$textColor};
        `
      }
      return tagDefaultModifiers[props.$status ?? DefaulStatusEnum.Disabled](props);
    }

    if (props.$mode === 'workInstruction' && '$status' in props) {
      return tagWorkInstructionModifiers[props.$status ?? DefaulStatusEnum.Disabled](props);
    }

    if ((props.$mode === 'request' || props.$mode === 'collection') && '$status' in props) {
      return tagCronoAnalysisModifiers[props.$status](props);
    }

    if (props.$mode === 'avnav' && '$status' in props) {
        const modifier = tagAvNavModifiers[props.$status];
        if (!modifier) return null;
        return modifier(props);
    }

    if (props.$mode === 'avnav-registers' && '$status' in props) {
      return tagAvNavRegistersModifiers[props.$status](props);
    }

    return null;
  }}

`;

type TagProps = { children: ReactNode } & CustomTagProps;

export function Tag(props: TagProps) {
  const { children } = props;

  if (props.$mode === 'default') {
    return (
      <CustomTag
        $status={props.$status}
        $mode={props.$mode}
        $size={props.$size}
        $backgroundColor={props.$backgroundColor}
        $textColor={props.$textColor}
      >
        {children}
      </CustomTag>
    );
  }

  if (props.$mode === 'workInstruction') {
    return (
      <CustomTag
        $status={props.$status}
        $mode={props.$mode}
        $size={props.$size}
      >
        {children}
      </CustomTag>
    );
  }

  return (
    <CustomTag $status={props.$status as any} $mode={props.$mode}>
      {children}
    </CustomTag>
  );
}


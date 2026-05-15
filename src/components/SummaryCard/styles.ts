import BigNumber from 'bignumber.js';
import styled, { css } from 'styled-components';

type CardProps = {
  $type: 'small' | 'medium' | 'large';
  $valueLOB?: string | number;
  $tkBgColor?: string;
  $tkBgValue?: string;
};

type CardMode = {
  $mode: 'modal' | 'page';
};

const LOBModifiers = {
  getColor: (value: string | number) => {
    if (new BigNumber(value).isGreaterThanOrEqualTo(85)) {
      return css`
        background-color: #14c850;

        & div {
          color: #ffffff;
        }
      `;
    } else if (new BigNumber(value).isGreaterThanOrEqualTo(75)) {
      return css`
        background-color: #FDB014;

        & div {
          color: #1f1f1f;
        }
      `;
    } else {
      return css`
        background-color: #e51e2a;

        & div {
          color: #ffffff;
        }
      `;
    }
  },
  default: (
    mode: 'modal' | 'page',
    type: 'small' | 'medium' | 'large',
    tkBgColor?: string,
    tkBgValue?: string
  ) => {
    if (mode === 'modal')
      if (type !== 'small' && tkBgColor && tkBgValue) {
        return css`
          background-color: ${({ theme }) =>
            theme.palette[tkBgColor][tkBgValue]};
        `;
      } else
        return css`
          background-color: ${({ theme }) => theme.palette.table?.bgTable};
        `;
    else if (mode === 'page')
      return css`
        background-color: ${({ theme }) => theme.palette.modal?.background};
      `;
  },
};

export const Card = styled.div<CardProps & CardMode>`
  & + & {
    margin-top: 1rem;
  }

  padding: ${({ $mode, $type }) =>
    // $mode === 'modal' && $type === 'small' ? '1rem' : '1.94rem'};
    $type === 'small' ? '0rem' : $mode === 'modal' ? '1rem' : '1.94rem'};

  font-family: 'Inter', sans-serif;

  display: flex;
  flex-direction: ${({ $type }) => ($type === 'small' ? 'row' : 'column')};

  /* min-width: 18.75rem; */
  min-width: ${({ $mode, $type }) =>
    $mode === 'modal' && $type === 'small' ? '17.188' : '18.75rem'};
  /* width: 100%; */
  max-width: ${({ $type, $mode }) =>
    $type === 'large' && $mode === 'page' ? '100%' : '31.25rem'};

  height: ${({ $type, $mode }) =>
    $type === 'small'
      ? '3.875rem'
      : $type === 'medium'
        ? $mode === 'page'
          ? '8.875rem'
          : '7rem'
        : $type === 'large' && $mode === 'page'
          ? '85%'
          : '11.8125rem'};
  /* border-radius: ${({ $type }) => ($type === 'small' ? '6px' : '24px')}; */
  border-radius: 0.75rem;

  ${({ theme }) => theme.breakpoints.down('xl')} {
    ${({ $type, $mode }) =>
      $type === 'medium' &&
      $mode === 'page' &&
      css`
        min-width: auto;
        width: auto;
      `}

    justify-content: space-between;
    min-width: ${({ $mode, $type }) =>
      $mode === 'page' && $type === 'small' && '18.25rem'};
  }

  ${({ theme }) => theme.breakpoints.up('xl')} {
    ${({ $type, $mode }) =>
      $type === 'medium' &&
      $mode === 'page' &&
      css`
        min-width: 13.75rem;
        width: 100%;
      `}
  }

  ${({ $valueLOB, $mode, $type, $tkBgColor, $tkBgValue }) =>
    $valueLOB === undefined
      ? LOBModifiers['default']($mode, $type, $tkBgColor, $tkBgValue)
      : LOBModifiers['getColor']($valueLOB)};
`;

export const ContentTitle = styled.div<CardProps & CardMode>`
  ${({ $type, $mode, theme }) => css`
    /* color: ${$type === 'small'
      ? theme.palette.common.white
      : theme.palette.table?.fontActive}; */
    color: ${() => theme.palette.common.white};
    font-size: '1rem';
    font-weight: 700;
    padding: ${() => ($type === 'small' && $mode === 'modal' ? '1.28rem 1.38rem' : '')};
    text-align: ${() =>
      $type === 'small' && $mode === 'modal' ? 'left' : 'center'};

    width: ${$type === 'small'
      ? $mode === 'page'
        ? '50%'
        : '9.5rem'
      : '100%'};
    /* height: ${$type === 'small' ? '100%' : '4.125rem'}; */

    /* background-color: ${$type === 'small'
      ? $mode === 'page'
        ? theme.palette.table?.title
        : 'red'
      : 'transparent'}; */
    background-color: ${$type === 'small'
      ? theme.palette.table?.title
      : 'transparent'};
    border-top-left-radius: ${$type === 'small' ? '6px' : ''};
    border-bottom-left-radius: ${$type === 'small' ? '6px' : ''};

    display: flex;
    justify-content: ${() =>
      $type === 'small' && $mode === 'modal' ? 'left' : 'center'};
    align-items: ${$type === 'small' ? 'center' : 'flex-end'};

    /* text-align: center; */
  `}
`;

export const ContentSubTitle = styled.div<CardProps & CardMode>`
  ${({ $type, $mode, theme }) => css`
    /* color: ${
      $type === 'small'
        ? theme.palette.common.white
        : theme.palette.table?.fontActive
    }; */
    color: ${() => theme.palette.common.white};
    font-size: 26px;
    font-weight: ${$type === 'small' ? '300' : '600'};
    padding: $type === 'small' ? '0.5rem' : '';
    text-align: left;

    width: ${
      $type === 'small' ? ($mode === 'page' ? '50%' : '9.5rem') : '100%'
    };
    /* height: ${$type === 'small' ? '100%' : '4.125rem'}; */

    /* background-color: ${
      $type === 'small'
        ? $mode === 'page'
          ? theme.palette.table?.title
          : 'red'
        : 'transparent'
    }; */
    background-color: ${
      $type === 'small' ? theme.palette.table?.title : 'transparent'
    };
    border-top-left-radius: ${$type === 'small' ? '6px' : ''};
    border-bottom-left-radius: ${$type === 'small' ? '6px' : ''};

    display: flex;
    justify-content: center;
    align-items: ${$type === 'small' ? 'center' : 'flex-end'};

    text-align: center;
  `}
`;

type CardValue = {
  $fontSize?: string;
};

export const ContentValue = styled.div<CardProps & CardMode & CardValue>`
  ${({ $type, $mode, theme, $fontSize }) => css`
    /* color: ${() => theme.palette.table?.fontActive}; */
    color: ${() => theme.palette.common.white};
    font-size: ${$fontSize ? $fontSize : '2rem'};
    font-weight: 700;

    width: ${$type === 'small'
      ? $mode === 'page'
        ? '50%'
        : '11.299375rem'
      : '100%'};
    height: ${$type === 'small' ? '100%' : 'calc(18rem - 4.125rem)'};

    display: flex;
    justify-content: center;
    align-items: center;
  `}
`;

export const ContentValueUph = styled.div<CardProps & CardMode>`
  ${({ $type, $mode, theme }) => css`
    color: ${() => theme.palette.table?.fontActive};
    font-size: ${$type === 'small' ? '2rem' : '5rem'};
    font-weight: 700;

    width: ${$type === 'small'
      ? $mode === 'page'
        ? '50%'
        : '10.5rem'
      : // : '14.0625rem'
        // '7.6875rem'
        '100%'};
    height: ${$type === 'small' ? '100%' : 'calc(18rem - 4.125rem)'};
    padding-right: ${() => $type === 'small' && $mode === 'modal' && '.75rem'};

    display: flex;
    justify-content: end;
    align-items: center;
    margin-right: ${() =>
      $type === 'small' && $mode === 'modal' ? '0' : '1rem'};
  `}

  ${({ theme }) => theme.breakpoints.down('xl')} {
    ${({ $type }) => css`
      width: ${$type === 'small' && '40%'};
    `}
  }
`;

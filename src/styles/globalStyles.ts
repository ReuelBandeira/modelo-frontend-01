import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.palette.background.default};
  }

  ::-webkit-scrollbar-thumb {
    background-color: ${({ theme }) =>
      theme.palette.mode === 'dark' ? '#555' : '#bbb'};
    border-radius: 10px;
  }

  .recharts-legend-wrapper * {
    color: ${({ theme }) => theme.palette.modal?.font} !important;
  }
`;

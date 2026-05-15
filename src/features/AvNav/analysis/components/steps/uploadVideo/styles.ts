import styled from "styled-components";
import { FormControlLabel } from "@mui/material";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  color: #fff;
  min-height: 100vh;
  gap: 2rem;
`;

export const Title = styled.h3`
  text-align: start;
  color: ${({ theme }) => theme.palette.card?.font};
  margin-bottom: 1rem;
`;

export const Typography = styled.h3`
  text-align: start;
  color: ${({ theme }) => theme.palette.card?.font};
  margin-bottom: 1rem;
`;

export const TypographyH4 = styled.h4`
  text-align: start;
  color: ${({ theme }) => theme.palette.card?.font};
  margin-bottom: 1rem;
  font-weight: 400;
`;

export const TypographyH4Center = styled.h4`
  text-align: center;
  color: ${({ theme }) => theme.palette.card?.font};
  margin-bottom: 1rem;
  font-weight: 400;
`;

export const TypographyCenter = styled.h3`
  text-align: center;
  color: ${({ theme }) => theme.palette.initial?.title02Mid};
  margin-bottom: 1rem;
`;

export const TypographyWhite = styled.h3`
  text-align: start;
  color: #fff;
  margin-left: 1rem;
`;

export const TypographyFileName = styled.h3`
  text-align: start;
  color: ${({ theme }) => theme.palette.initial?.title02Mid};
  margin-bottom: 0rem;
`;

export const OptionLabel = styled(FormControlLabel)<{ checked?: boolean }>(
  ({ checked }) => ({
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.75rem 1rem",
    border: "1px solid #B0B0B0",
    borderRadius: "8px",
    marginBottom: "0.5rem",
    backgroundColor: checked ? "#111827" : "transparent",
    cursor: "pointer",
    transition: "background 0.2s ease-in-out",
    color: "#5D5D5D",
    "&:hover": {
      backgroundColor: checked ? "#1f2937" : "rgba(255, 255, 255, 0.05)",
    },
    "& .MuiRadio-root": {
      color: "#3b82f6",
    },
  })
);

export const TypographyH4500 = styled.h4`
  text-align: start;
  color: ${({ theme }) => theme.palette.card?.font};
  margin-bottom: 1rem;
  font-weight: 500;
`;

export const ListItem = styled.h4`
  display: list-item;
  color: ${({ theme }) => theme.palette.card?.font};
  font-weight: 400;
`;

export const TypographyH4CenterError = styled.h4`
  text-align: center;
  color: #C21D27;
  margin-bottom: 1rem;
  font-weight: 400;
`;
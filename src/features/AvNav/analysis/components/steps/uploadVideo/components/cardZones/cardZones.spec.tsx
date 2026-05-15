import {fireEvent, render,screen} from '@testing-library/react'
import { vi } from "vitest"
import CardZone from "."
import { themeOptions } from "@/test-utils/mocks/themeMock"
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';


const TestWrapper = ({children}: {children: React.ReactNode}) => {
    const testTheme = createTheme(themeOptions);

    return (
        <MuiThemeProvider theme={testTheme}>
            <StyledThemeProvider theme={testTheme}>
                {children}
            </StyledThemeProvider>
        </MuiThemeProvider>
    )
}


  describe('CardZone', () => {
        const defaultProps = {
         maskType: '1',
         onChangeMaskType: vi.fn()
        }

        it('deve redenrizar corretamente o card zone', () => {

            render(<CardZone {...defaultProps} />, {wrapper: TestWrapper})
            expect(screen.getByText(/Horizontal/i)).toBeInTheDocument();
            expect(screen.getByText(/Vertical/i)).toBeInTheDocument();

        });

        it ('deve chamar onChangeMaskType com "2" quando Vertical zone é selecionado', () => {
            render(<CardZone {...defaultProps} />, {wrapper: TestWrapper});

            const verticalZone = screen.getByText(/Vertical/i);
            fireEvent.click(verticalZone);

            expect(defaultProps.onChangeMaskType).toHaveBeenCalledWith("2")
        });

        it('deve chamar onChangeMaskType com "1" quando Horizontal zone é selecionado', () => {
            render (<CardZone {...defaultProps} />, {wrapper: TestWrapper});

            const horizontalZone = screen.getByText(/Horizontal/i);
            fireEvent.click(horizontalZone);

            expect(defaultProps.onChangeMaskType).toHaveBeenCalledWith("1");
        });
    })

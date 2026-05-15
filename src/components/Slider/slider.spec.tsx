
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { themeOptions } from '@/test-utils/mocks/themeMock';
import { vi } from 'vitest';
import SliderAvnav from '.';
import { fireEvent, render, screen } from '@testing-library/react';


const TestWrapper  = ({children}: {children:React.ReactNode}) => {
    const testTheme = createTheme(themeOptions);

    return (
        <MuiThemeProvider theme={testTheme}>
            <StyledThemeProvider theme={testTheme}>{children}</StyledThemeProvider>
        </MuiThemeProvider>
    )

}

describe('SliderAvnav', () => {
    const mockHandleChange = vi.fn();


    const defaultProps = {
        value: 0.5,
        disable: true,
        handleChange: mockHandleChange
    }

    it ('deve renderizar corretamente o slider', () => {

        render(
            <SliderAvnav {...defaultProps} /> , {wrapper: TestWrapper}
        )

            const sliderInput = screen.getByLabelText(/volume/i);
            expect(sliderInput).toBeInTheDocument();
            expect(sliderInput).toHaveValue('0.5');

    });


    it('deve chamar handleChange quando value mudar', () => {
        render(<SliderAvnav {...defaultProps} />, { wrapper: TestWrapper });

        const sliderInput = screen.getByLabelText(/volume/i);

        fireEvent.change(sliderInput, { target: { value: 0.7 } });

        expect(mockHandleChange).toHaveBeenCalledTimes(1);
  });



})
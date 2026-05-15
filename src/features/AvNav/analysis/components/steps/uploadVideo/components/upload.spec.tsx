import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FormProvider, useForm } from 'react-hook-form';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StepUpload } from '@/features/AvNav/analysis/components/steps/uploadVideo';
import { AvNavSchema } from '@/features/validations/AvNav';
import { vi } from 'vitest';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { themeOptions } from '@/test-utils/mocks/themeMock';

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm<AvNavSchema>();
  const queryClient = new QueryClient();
  const testTheme = createTheme(themeOptions);

  return (
    <MuiThemeProvider theme={testTheme}>
      <StyledThemeProvider theme={testTheme}>
        <QueryClientProvider client={queryClient}>
          <FormProvider {...methods}>{children}</FormProvider>
        </QueryClientProvider>
      </StyledThemeProvider>
    </MuiThemeProvider>
  );
};

describe('StepUpload', () => {
  const defaultProps = {
    avnavId:1,
    cronId: 1,
    workId: 123,
    videoFile: null,
    maskType: "1",
    videoURL: '',
    onUploaded: vi.fn(),
    onDeleteSuccess: vi.fn(),
    onMaskTypechange: vi.fn()
  };

  it('deve renderizar o botão de selecionar vídeo', () => {
    render(<StepUpload {...defaultProps} />, { wrapper: TestWrapper });
    // Procurando pelo texto da chave de tradução
    expect(
      screen.getByRole('button', { name: /avnav.videoUpload.button.selectFile/i })
    ).toBeInTheDocument();
  });

  it('deve permitir selecionar um arquivo de vídeo', async () => {
    render(<StepUpload {...defaultProps} />, { wrapper: TestWrapper });

    const inputFile = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['dummy'], 'video.mp4', { type: 'video/mp4' });

    fireEvent.change(inputFile, { target: { files: [file] } });

    await waitFor(() => {
      expect(inputFile.files?.[0]).toBe(file);
    });
  });

  it('deve chamar onUploaded após upload bem-sucedido', async () => {
    render(<StepUpload {...defaultProps} />, { wrapper: TestWrapper });

    const inputFile = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['dummy'], 'video.mp4', { type: 'video/mp4' });

    fireEvent.change(inputFile, { target: { files: [file] } });

    await waitFor(() => {
      expect(defaultProps.onUploaded).toHaveBeenCalled();
    });
  });

  it('não deve renderizar o preview do vídeo se videoURL for vazio', () => {
    render(<StepUpload {...defaultProps} videoURL="" />, { wrapper: TestWrapper });
    expect(screen.queryByTestId('video-preview')).not.toBeInTheDocument();
  });

  it('deve exibir o preview do vídeo após upload', async () => {
    render(<StepUpload {...defaultProps} videoURL="blob://dummy-video" />, {
      wrapper: TestWrapper,
    });

    const videoPreview = (await screen.findByTestId('video-preview')) as HTMLVideoElement;

    expect(videoPreview).toBeInTheDocument();
    expect(videoPreview.src).toContain('blob://dummy-video');
  });
});

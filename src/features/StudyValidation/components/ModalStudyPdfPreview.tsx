import CloseIcon from '@mui/icons-material/Close';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { Alert, CircularProgress, Fab } from '@mui/material';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useRef, useState } from 'react';
import { ContentStackPdf, FloatingActions, ModalContentPdf, StyledModalPdf } from './style';
import logoBottom64 from './logoBottom64';

interface Props {
  open: boolean;
  onClose: () => void;
  content: React.ReactNode;
  fileName?: string;
}

export function ModalStudyPdfPreview({ open, onClose, content, fileName = 'cronoanalise' }: Props) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addLogoToPage = async (pdf: jsPDF, logoSrc: string) => {
    return new Promise<void>((resolve) => {
      const img = new Image();
      img.src = logoSrc;
      img.onload = () => {
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        const logoWidth = 200;
        const logoHeight = (img.height * logoWidth) / img.width;

        const x = pageWidth - logoWidth - -80;
        const y = pageHeight - logoHeight / 2;

        pdf.addImage(img, 'PNG', x, y, logoWidth, logoHeight);

        resolve();
      };
    });
  };

  const handleDownloadPDF = async () => {
    if (!contentRef.current) return;

    setIsLoading(true);
    setError(null);

    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 5;

      // Captura todas as páginas marcadas com as classes específicas
      const sections = contentRef.current.querySelectorAll('[class^="pdf-page"]');

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i] as HTMLElement;

        // Clona cada seção individual
        const clone = section.cloneNode(true) as HTMLElement;
        clone.style.zoom = '1';
        clone.style.width = section.offsetWidth + 'px';
        clone.style.transformOrigin = 'top left';

        const tempContainer = document.createElement('div');
        tempContainer.style.position = 'fixed';
        tempContainer.style.top = '-9999px';
        tempContainer.style.left = '-9999px';
        tempContainer.style.backgroundColor = '#fff';
        tempContainer.style.width = clone.style.width;
        tempContainer.appendChild(clone);
        document.body.appendChild(tempContainer);

        const canvas = await html2canvas(clone, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#fff',
          logging: false,
        });

        document.body.removeChild(tempContainer);

        const imgData = canvas.toDataURL('image/png');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfImgWidth = pageWidth - margin * 2;
        const pdfImgHeight = (imgProps.height * pdfImgWidth) / imgProps.width;

        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'PNG', margin, margin, pdfImgWidth, pdfImgHeight);
        await addLogoToPage(pdf, logoBottom64);
      }

      pdf.save(`${fileName}.pdf`);
    } catch (err) {
      setError('Erro ao gerar PDF. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!open) return null;

  return (
    <StyledModalPdf>
      <ModalContentPdf>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <ContentStackPdf ref={contentRef} style={{ zoom: 0.7 }}>
          {content}
        </ContentStackPdf>

        <FloatingActions>
          <Fab color="primary" onClick={handleDownloadPDF} disabled={isLoading}>
            {isLoading ? (
              <CircularProgress size={28} sx={{ color: '#fff' }} />
            ) : (
              <PictureAsPdfIcon />
            )}
          </Fab>
          <Fab
            onClick={onClose}
            disabled={isLoading}
            sx={{
              background: '#fff',
              border: '1.5px solid #bbb',
              ml: 2,
            }}
          >
            <CloseIcon />
          </Fab>
        </FloatingActions>
      </ModalContentPdf>
    </StyledModalPdf>
  );
}

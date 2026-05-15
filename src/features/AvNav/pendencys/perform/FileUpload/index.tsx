import { Box, Button, IconButton, Typography, useTheme } from '@mui/material';
import { DownloadIcon, Trash2 } from 'lucide-react';
import UploadIcon from '@mui/icons-material/Upload';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  TypographyCenter,
  TypographyFileName,
  TypographyH4Center,
} from '@/features/AvNav/analysis/components/steps/uploadVideo/styles';

type FileUploadProps = {
  file: any;
  downloadFile?: any;
  onFileSelect: (file: File) => void;
  onDelete: () => void;
  isView?: boolean;
  attachedSizeBytes?: string;
  status?: number;
};

export const FileUpload: React.FC<FileUploadProps> = ({
  file,
  onFileSelect,
  onDelete,
  isView,
  status,
  downloadFile,
  attachedSizeBytes,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const fileView = file;

  const handleFile = (file?: File | null) => {
    if (!file) return;
    setErrorMessage(null);
    onFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    handleFile(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0] ?? null);
    if (e.target.files && inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleAreaClick = () => {
    inputRef.current?.click();
  };
  
  return (
    <Box sx={{ width: '100%', mt: 2 }}>
      <input ref={inputRef} type="file" style={{ display: 'none' }} onChange={handleInputChange} />

      {!file ? (
        <Box
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={handleAreaClick}
          sx={{
            border: `2px dashed ${theme.palette.modal?.line}`,
            borderRadius: 2,
            p: 4,
            textAlign: 'center',
            backgroundColor: 'none',
            mb: 2,
            transition: 'background-color 0.2s ease',
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          <TypographyCenter>{t('avnav.videoUpload.fileUpload')}</TypographyCenter>
          <TypographyH4Center>{t('avnav.videoUpload.uploadDescription')}</TypographyH4Center>
          <Button
            variant="outlined"
            startIcon={<UploadIcon />}
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
            sx={{
              borderRadius: '50px',
              borderColor: theme.palette.buttons?.btOutlineDefault,
              color: theme.palette.buttons?.btOutlineDefault,
              textTransform: 'none',
              fontWeight: 500,
              px: 3,
              '&:hover': {
                borderColor: theme.palette.buttons?.btOutlineDefault,
                backgroundColor: 'rgba(25, 118, 210, 0.04)',
              },
            }}
          >
            {t('avnav.videoUpload.button.selectFile')}
          </Button>
          {errorMessage && <Typography sx={{ mt: 2, color: 'red' }}>{errorMessage}</Typography>}
        </Box>
      ) : (
        <Box
          sx={{
            backgroundColor: theme.palette.card?.lineAnexo,
            borderRadius: 2,
            p: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mt: 1,
          }}
        >
          {(fileView?.attachedName || file.name) && (
            <>
              <Box>
                <TypographyFileName>{fileView?.attachedName || file.name}</TypographyFileName>

                <Typography variant="body2" color="text.secondary">
                  {((file.size || attachedSizeBytes) / 1024).toFixed(1)} KB
                </Typography>
              </Box>
              <Box>
                {downloadFile && status === 3 && (fileView?.attachedName || file.name) && (
                  <IconButton
                    onClick={async () => {
                      try {
                        const response = await fetch(downloadFile);
                        const blob = await response.blob();

                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = fileView?.attachedName || file.name;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        window.URL.revokeObjectURL(url);
                      } catch (error) {
                        console.error('Erro ao baixar arquivo:', error);
                      }
                    }}
                    aria-label="Download arquivo"
                  >
                    <DownloadIcon />
                  </IconButton>
                )}
                {!isView && (
                  <IconButton onClick={onDelete} aria-label="Remover arquivo">
                    <Trash2 />
                  </IconButton>
                )}
              </Box>
            </>
          )}

          {/* {downloadFile && isView && (fileView?.attachedName || file.name) && (
            <IconButton
              onClick={async () => {
                try {
                  const response = await fetch(downloadFile);
                  const blob = await response.blob();

                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = fileView?.attachedName || file.name;
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  window.URL.revokeObjectURL(url);
                } catch (error) {
                  console.error('Erro ao baixar arquivo:', error);
                }
              }}
              aria-label="Download arquivo"
            >
              <DownloadIcon />
            </IconButton>
          )} */}
        </Box>
      )}
    </Box>
  );
};

import { FormEventHandler, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { DetailsEditIcon } from '@/assets/icons/detailsEdit';

import { Button } from '@/components/UI';
import { Dialog as DialogComponents } from '@components/Dialog';

import { ButtonsEnum } from '@/enums/button';

import { Actions, Dialog, Divider, EditButton, Title } from './styles';

type BaseModalProps = {
  isOpen: boolean;
  mode: 'default' | 'create' | 'edit' | 'preview' | 'onlyPreview';
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
};

type PreviewModeProps = BaseModalProps & {
  mode: 'onlyPreview';
  title: string;
  isOpenAlertExit?: boolean;
  isOpenAlertSave?: boolean;
  hasFooter?: {
    isOpenAlertExit?: boolean;
    isOpenAlertSave?: boolean;
    cancel?: string;
  };
};

type DefaultModeProps = BaseModalProps & {
  title: string;
  mode: 'default';
  hasFooter?: {
    disableSubmit: boolean;
    onSubmit: () => void;
    isOpenAlertExit?: boolean;
    isOpenAlertSave?: boolean;
    cancel?: string;
    save?: string;
  };
};

type CreateModeProps = BaseModalProps & {
  title: string;
  isOpenAlertExit: boolean;
  isOpenAlertSave: boolean;
  disableSubmit: boolean;
  mode: 'create';
  onSubmit: FormEventHandler<HTMLFormElement>;
};

type EditPreviewModeProps = BaseModalProps & {
  previewTitle: string;
  editTitle: string;
  isOpenAlertExit: boolean;
  isOpenAlertSave: boolean;
  mode: 'edit' | 'preview';
  onEdit: () => void;
  disableSubmit: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
};

export type ModalProps =
  | DefaultModeProps
  | CreateModeProps
  | EditPreviewModeProps
  | PreviewModeProps;

export function Modal(props: ModalProps) {
  const { t } = useTranslation();

  const { isOpen, mode, onClose, maxWidth } = props;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      $isOpenAlertExit={
        mode === 'default' || mode === 'onlyPreview'
          ? !!props.hasFooter?.isOpenAlertExit
          : props.isOpenAlertExit
      }
      $isOpenAlertSave={
        mode === 'default' || mode === 'onlyPreview'
          ? !!props.hasFooter?.isOpenAlertSave
          : props.isOpenAlertSave
      }
      $maxWidth={maxWidth}
      fullWidth
    >
      <Title>
        {(mode === 'create' || mode === 'default' || mode === 'onlyPreview') && t(props.title)}
        {mode === 'edit' && t(props.editTitle)}
        {mode === 'preview' && t(props.previewTitle)}
      </Title>
      <DialogComponents.Content>
        {(mode === 'create' || mode === 'edit' || mode === 'preview') && (
          <form onSubmit={props.onSubmit}>
            {mode === 'preview' && (
              <EditButton buttonType="square" variant="contained" onClick={() => props.onEdit()}>
                <DetailsEditIcon />
              </EditButton>
            )}

            {props.children}

            {(mode === 'edit' || mode === 'create') && (
              <>
                <Divider />

                <Actions>
                  <Button onClick={onClose} variant="outlined">
                    {t(ButtonsEnum.Cancel)}
                  </Button>
                  <Button variant="contained" type="submit" disabled={props.disableSubmit}>
                    {t(ButtonsEnum.Save)}
                  </Button>
                </Actions>
              </>
            )}
          </form>
        )}

        {(mode === 'default' || mode === 'onlyPreview') && props.children}
        {mode === 'default' && !!props.hasFooter && (
          <>
            <Divider />

            <Actions>
              <Button onClick={onClose} variant="outlined">
                {t(props.hasFooter.cancel ?? ButtonsEnum.Cancel)}
              </Button>
              <Button
                variant="contained"
                disabled={props.hasFooter.disableSubmit}
                onClick={props.hasFooter.onSubmit}
              >
                {t(props.hasFooter.save ?? ButtonsEnum.Save)}
              </Button>
            </Actions>
          </>
        )}
        {mode === 'onlyPreview' && !!props.hasFooter && (
          <>
            <Divider />

            <Actions>
              <Button onClick={onClose} variant="outlined">
                {t(props.hasFooter.cancel ?? ButtonsEnum.Cancel)}
              </Button>
            </Actions>
          </>
        )}
      </DialogComponents.Content>
    </Dialog>
  );
}

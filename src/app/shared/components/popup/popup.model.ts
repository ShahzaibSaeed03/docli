export type PopupType = 'error' | 'confirm';

export interface PopupConfig {
  type: PopupType;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

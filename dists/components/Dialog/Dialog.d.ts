import { DialogProps, ButtonProps, SxProps, Theme } from '@mui/material';
export type DialogButton = {
    label: string;
    onClick: () => void;
    variant?: 'text' | 'outlined' | 'contained';
    color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
    disabled?: boolean;
    buttonProps?: ButtonProps;
};
export type MyDialogProps = {
    open: boolean;
    title: string;
    description?: string | React.ReactNode;
    onClose: () => void;
    confirmButton?: DialogButton;
    cancelButton?: DialogButton;
    additionalButtons?: DialogButton[];
    maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
    fullWidth?: boolean;
    fullScreen?: boolean;
    disableBackdropClick?: boolean;
    showActions?: boolean;
    titleSx?: SxProps<Theme>;
    contentSx?: SxProps<Theme>;
    actionsSx?: SxProps<Theme>;
    dialogProps?: Omit<DialogProps, 'open' | 'onClose'>;
} & Pick<DialogProps, 'sx'>;
declare const MyDialog: ({ open, title, description, onClose, confirmButton, cancelButton, additionalButtons, maxWidth, fullWidth, fullScreen, disableBackdropClick, showActions, titleSx, contentSx, actionsSx, dialogProps, sx, }: MyDialogProps) => import("react/jsx-runtime").JSX.Element;
export default MyDialog;

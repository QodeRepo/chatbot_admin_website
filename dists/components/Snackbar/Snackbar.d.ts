import { AlertColor, SnackbarOrigin } from '@mui/material';
type MySnackbarProps = {
    open: boolean;
    message: string;
    severity?: AlertColor;
    duration?: number;
    position?: SnackbarOrigin;
    onClose: () => void;
};
declare const MySnackbar: ({ open, message, severity, duration, position, onClose, }: MySnackbarProps) => import("react/jsx-runtime").JSX.Element;
export default MySnackbar;

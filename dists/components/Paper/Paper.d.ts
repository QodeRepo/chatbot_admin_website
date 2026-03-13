import { PaperProps, SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
export type MyPaperProps = {
    children?: ReactNode;
    elevation?: PaperProps['elevation'];
    variant?: PaperProps['variant'];
    square?: boolean;
    sx?: SxProps<Theme>;
};
declare const MyPaper: ({ children, elevation, variant, square, sx, }: MyPaperProps) => import("react/jsx-runtime").JSX.Element;
export default MyPaper;

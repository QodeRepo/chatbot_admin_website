import { BoxProps, SxProps, Theme } from '@mui/material';
import { ElementType, ReactNode } from 'react';
export type MyBoxProps<C extends ElementType = 'div'> = {
    children?: ReactNode;
    component?: C;
    sx?: SxProps<Theme>;
} & Omit<BoxProps<C>, 'component' | 'sx' | 'children'>;
declare const MyBox: <C extends ElementType = "div">({ children, component, sx, ...props }: MyBoxProps<C>) => import("react/jsx-runtime").JSX.Element;
export default MyBox;

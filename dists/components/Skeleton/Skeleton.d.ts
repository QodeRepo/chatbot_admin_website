import { SkeletonProps } from '@mui/material';
export type SkeletonItem = {
    variant?: 'text' | 'rectangular' | 'rounded' | 'circular';
    width?: number | string;
    height?: number | string;
    animation?: 'pulse' | 'wave' | false;
    sx?: SkeletonProps['sx'];
};
export type MySkeletonProps = {
    items?: SkeletonItem[];
    count?: number;
    spacing?: number;
} & SkeletonProps;
declare const MySkeleton: ({ items, count, spacing, ...props }: MySkeletonProps) => import("react/jsx-runtime").JSX.Element;
export default MySkeleton;

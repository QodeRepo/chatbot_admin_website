import { SxProps, Theme } from '@mui/material';
type CardAction = {
    label: string;
    onClick: () => void;
    variant?: 'text' | 'outlined' | 'contained';
    color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
};
type MyCardProps = {
    title?: string;
    subtitle?: string;
    description?: string;
    image?: string;
    imageHeight?: number;
    actions?: CardAction[];
    elevation?: number;
    sx?: SxProps<Theme>;
};
declare const MyCard: ({ title, subtitle, description, image, imageHeight, actions, elevation, sx, }: MyCardProps) => import("react/jsx-runtime").JSX.Element;
export default MyCard;

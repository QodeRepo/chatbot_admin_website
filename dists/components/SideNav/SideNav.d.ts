import { DrawerProps, IconButtonProps, SxProps, Theme } from '@mui/material';
export type NavItem = {
    label: string;
    icon: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
};
export type MySideNavProps = {
    width: number;
    title: string;
    items: NavItem[];
    anchor?: 'left' | 'right' | 'top' | 'bottom';
    menuIcon?: React.ReactNode;
    defaultActive?: string;
    showDivider?: boolean;
    headerBgColor?: string;
    headerTextColor?: string;
    iconButtonProps?: IconButtonProps;
    drawerProps?: Omit<DrawerProps, 'open' | 'onClose' | 'anchor'>;
    headerSx?: SxProps<Theme>;
    listSx?: SxProps<Theme>;
};
declare const MySideNav: ({ width, title, items, anchor, menuIcon, defaultActive, showDivider, headerBgColor, headerTextColor, iconButtonProps, drawerProps, headerSx, listSx, }: MySideNavProps) => import("react/jsx-runtime").JSX.Element;
export default MySideNav;

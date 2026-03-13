import { TypographyProps } from '@mui/material';
type MyTypographyProps = TypographyProps & {
    text: string;
};
declare const MyTypography: ({ text, ...props }: MyTypographyProps) => import("react/jsx-runtime").JSX.Element;
export default MyTypography;

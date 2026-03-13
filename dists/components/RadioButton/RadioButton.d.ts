import { RadioGroupProps, FormControlProps } from '@mui/material';
export type RadioOption = {
    value: string;
    label: string;
    disabled?: boolean;
};
export type MyRadioButtonProps = {
    label: string;
    options: RadioOption[];
    value: string;
    onChange: (value: string) => void;
    row?: boolean;
    color?: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' | 'default';
    size?: 'small' | 'medium';
    formControlProps?: FormControlProps;
} & Omit<RadioGroupProps, 'onChange'>;
declare const MyRadioButton: ({ label, options, value, onChange, row, color, size, formControlProps, ...props }: MyRadioButtonProps) => import("react/jsx-runtime").JSX.Element;
export default MyRadioButton;

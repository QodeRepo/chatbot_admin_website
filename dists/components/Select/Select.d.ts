import { SelectProps, FormControlProps, SxProps, Theme } from '@mui/material';
export type OptionType = {
    value: string;
    label: string;
    disabled?: boolean;
};
export type MySelectProps = {
    label: string;
    value: string;
    options: OptionType[];
    onChange: (value: string) => void;
    disabled?: boolean;
    error?: boolean;
    helperText?: string;
    fullWidth?: boolean;
    required?: boolean;
    variant?: 'outlined' | 'filled' | 'standard';
    size?: 'small' | 'medium';
    multiple?: boolean;
    placeholder?: string;
    formControlProps?: FormControlProps;
    selectProps?: Omit<SelectProps, 'value' | 'onChange' | 'label'>;
    sx?: SxProps<Theme>;
};
declare const MySelect: ({ label, value, options, onChange, disabled, error, helperText, fullWidth, required, variant, size, multiple, placeholder, formControlProps, selectProps, sx, }: MySelectProps) => import("react/jsx-runtime").JSX.Element;
export default MySelect;

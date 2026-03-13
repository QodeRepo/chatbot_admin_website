import { CheckboxProps, FormControlLabelProps } from '@mui/material';
export type MyCheckboxProps = {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    labelPlacement?: 'end' | 'start' | 'top' | 'bottom';
    formControlLabelProps?: Omit<FormControlLabelProps, 'control' | 'label'>;
} & Omit<CheckboxProps, 'onChange' | 'checked'>;
declare const MyCheckbox: ({ label, checked, onChange, labelPlacement, formControlLabelProps, ...props }: MyCheckboxProps) => import("react/jsx-runtime").JSX.Element;
export default MyCheckbox;

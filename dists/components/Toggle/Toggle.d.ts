import { SwitchProps, FormControlLabelProps } from '@mui/material';
export type MyToggleProps = {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    labelPlacement?: 'end' | 'start' | 'top' | 'bottom';
    formControlLabelProps?: Omit<FormControlLabelProps, 'control' | 'label'>;
} & Omit<SwitchProps, 'onChange' | 'checked'>;
declare const MyToggle: ({ label, checked, onChange, labelPlacement, formControlLabelProps, ...props }: MyToggleProps) => import("react/jsx-runtime").JSX.Element;
export default MyToggle;

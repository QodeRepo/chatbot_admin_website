import { AccordionProps } from '@mui/material';
export type AccordionItem = {
    id: string;
    title: string;
    content: string | React.ReactNode;
    disabled?: boolean;
};
export type MyAccordionProps = {
    items: AccordionItem[];
    expanded?: string | false;
    onChange?: (panel: string) => void;
    allowMultiple?: boolean;
    expandIcon?: React.ReactNode;
} & Omit<AccordionProps, 'onChange' | 'expanded' | 'children'>;
declare const MyAccordion: ({ items, expanded, onChange, allowMultiple, expandIcon, ...props }: MyAccordionProps) => import("react/jsx-runtime").JSX.Element;
export default MyAccordion;

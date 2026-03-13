export declare const spacingTokens: {
    baseUnit: number;
    scale: {
        0: number;
        0.5: number;
        1: number;
        1.5: number;
        2: number;
        2.5: number;
        3: number;
        3.5: number;
        4: number;
        5: number;
        6: number;
        7: number;
        8: number;
        9: number;
        10: number;
        12: number;
        16: number;
        20: number;
        24: number;
        32: number;
    };
    named: {
        xxs: number;
        xs: number;
        sm: number;
        md: number;
        lg: number;
        xl: number;
        xxl: number;
        xxxl: number;
    };
    component: {
        padding: {
            button: {
                small: string;
                medium: string;
                large: string;
            };
            input: {
                small: string;
                medium: string;
                large: string;
            };
            card: {
                default: number;
                dense: number;
                comfortable: number;
            };
            dialog: {
                default: number;
                dense: number;
            };
        };
        margin: {
            section: number;
            subsection: number;
            element: number;
        };
        gap: {
            tight: number;
            normal: number;
            relaxed: number;
            loose: number;
        };
    };
};
export type SpacingTokens = typeof spacingTokens;

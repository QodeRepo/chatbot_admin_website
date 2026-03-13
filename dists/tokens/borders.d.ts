export declare const borderTokens: {
    width: {
        none: number;
        thin: number;
        medium: number;
        thick: number;
        extraThick: number;
    };
    radius: {
        none: number;
        xs: number;
        sm: number;
        md: number;
        lg: number;
        xl: number;
        '2xl': number;
        '3xl': number;
        full: number;
        circle: string;
    };
    style: {
        none: string;
        solid: string;
        dashed: string;
        dotted: string;
    };
    component: {
        button: {
            radius: number;
            width: number;
        };
        input: {
            radius: number;
            width: number;
            focusWidth: number;
        };
        card: {
            radius: number;
            width: number;
        };
        dialog: {
            radius: number;
            width: number;
        };
        chip: {
            radius: number;
            width: number;
        };
    };
};
export type BorderTokens = typeof borderTokens;
